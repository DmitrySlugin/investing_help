#!/usr/bin/env python3
from __future__ import annotations

import json
import os
import re
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import dataclass, replace
from datetime import datetime, timedelta
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Dict, List
from urllib.error import URLError
from urllib.parse import parse_qs, quote, quote_plus, unquote, urlparse
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET


ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = int(os.environ.get("PORT", "8000"))
HISTORY_MAX_POINTS = 90
HISTORY_LOOKBACK_DAYS = 180
DEFAULT_HISTORY_TIMEFRAME = "1d"
HTTP_REQUEST_TIMEOUT = 4.5
HTTP_RETRY_DELAY = 0.2
DETAIL_QUOTE_CACHE_TTL = 20

TIMEFRAME_CONFIG: Dict[str, Dict[str, Any]] = {
    "1m": {
        "label": "1 минута",
        "max_points": 90,
        "moex_interval": 1,
        "moex_lookback": timedelta(hours=2),
        "binance_interval": "1m",
        "binance_limit": 90,
        "yahoo_interval": "1m",
        "yahoo_range": "1d",
    },
    "5m": {
        "label": "5 минут",
        "max_points": 96,
        "moex_interval": 1,
        "moex_lookback": timedelta(hours=8),
        "moex_aggregate": 5,
        "binance_interval": "5m",
        "binance_limit": 96,
        "yahoo_interval": "5m",
        "yahoo_range": "5d",
    },
    "10m": {
        "label": "10 минут",
        "max_points": 96,
        "moex_interval": 10,
        "moex_lookback": timedelta(days=2),
        "binance_interval": "5m",
        "binance_limit": 192,
        "binance_aggregate": 2,
        "yahoo_interval": "5m",
        "yahoo_range": "5d",
        "yahoo_aggregate": 2,
    },
    "30m": {
        "label": "30 минут",
        "max_points": 96,
        "moex_interval": 10,
        "moex_lookback": timedelta(days=6),
        "moex_aggregate": 3,
        "binance_interval": "30m",
        "binance_limit": 96,
        "yahoo_interval": "30m",
        "yahoo_range": "1mo",
    },
    "1h": {
        "label": "1 час",
        "max_points": 96,
        "moex_interval": 60,
        "moex_lookback": timedelta(days=10),
        "binance_interval": "1h",
        "binance_limit": 96,
        "yahoo_interval": "60m",
        "yahoo_range": "3mo",
    },
    "4h": {
        "label": "4 часа",
        "max_points": 90,
        "moex_interval": 60,
        "moex_lookback": timedelta(days=45),
        "moex_aggregate": 4,
        "binance_interval": "4h",
        "binance_limit": 90,
        "yahoo_interval": "60m",
        "yahoo_range": "6mo",
        "yahoo_aggregate": 4,
    },
    "1d": {
        "label": "1 день",
        "max_points": 180,
        "moex_interval": 24,
        "moex_lookback": timedelta(days=540),
        "binance_interval": "1d",
        "binance_limit": 180,
        "yahoo_interval": "1d",
        "yahoo_range": "1y",
        "fallback_aggregate": 1,
    },
    "1w": {
        "label": "Неделя",
        "max_points": 156,
        "moex_interval": 7,
        "moex_lookback": timedelta(days=365 * 4),
        "binance_interval": "1w",
        "binance_limit": 156,
        "yahoo_interval": "1wk",
        "yahoo_range": "5y",
        "fallback_aggregate": 5,
    },
    "1mo": {
        "label": "Месяц",
        "max_points": 120,
        "moex_interval": 31,
        "moex_lookback": timedelta(days=365 * 12),
        "binance_interval": "1M",
        "binance_limit": 120,
        "yahoo_interval": "1mo",
        "yahoo_range": "10y",
        "fallback_aggregate": 21,
    },
    "3mo": {
        "label": "3 месяца",
        "max_points": 80,
        "moex_interval": 31,
        "moex_lookback": timedelta(days=365 * 24),
        "moex_aggregate": 3,
        "binance_interval": "1M",
        "binance_limit": 240,
        "binance_aggregate": 3,
        "yahoo_interval": "1mo",
        "yahoo_range": "max",
        "yahoo_aggregate": 3,
        "fallback_aggregate": 63,
    },
    "6mo": {
        "label": "Полгода",
        "max_points": 60,
        "moex_interval": 31,
        "moex_lookback": timedelta(days=365 * 30),
        "moex_aggregate": 6,
        "binance_interval": "1M",
        "binance_limit": 360,
        "binance_aggregate": 6,
        "yahoo_interval": "1mo",
        "yahoo_range": "max",
        "yahoo_aggregate": 6,
        "fallback_aggregate": 126,
    },
    "1y": {
        "label": "Год",
        "max_points": 40,
        "moex_interval": 31,
        "moex_lookback": timedelta(days=365 * 35),
        "moex_aggregate": 12,
        "binance_interval": "1M",
        "binance_limit": 480,
        "binance_aggregate": 12,
        "yahoo_interval": "1mo",
        "yahoo_range": "max",
        "yahoo_aggregate": 12,
        "fallback_aggregate": 252,
    },
}


@dataclass(frozen=True)
class InstrumentConfig:
    ticker: str
    name: str
    type: str
    country: str
    market: str
    source: str
    source_symbol: str
    alert: str
    favorite: bool = False
    board: str = ""
    history_symbol: str = ""


INSTRUMENTS: List[InstrumentConfig] = [
    InstrumentConfig("SBER", "Сбербанк", "stock", "RU", "MOEX", "moex_shares", "SBER", "Цена > 330 ₽", True, "TQBR"),
    InstrumentConfig("LKOH", "ЛУКОЙЛ", "stock", "RU", "MOEX", "moex_shares", "LKOH", "Дивиденды", True, "TQBR"),
    InstrumentConfig("GAZP", "Газпром", "stock", "RU", "MOEX", "moex_shares", "GAZP", "Отчет", False, "TQBR"),
    InstrumentConfig("ROSN", "Роснефть", "stock", "RU", "MOEX", "moex_shares", "ROSN", "Нефть", False, "TQBR"),
    InstrumentConfig("YDEX", "Яндекс", "stock", "RU", "MOEX", "moex_shares", "YDEX", "Технологии", False, "TQBR"),
    InstrumentConfig("LQDT", "LQDT ETF", "fund", "RU", "MOEX", "moex_shares", "LQDT", "Фонд ликвидности", False, "TQTF"),
    InstrumentConfig("SU26238RMFS4", "ОФЗ 26238", "bond", "RU", "MOEX", "moex_bonds", "SU26238RMFS4", "Купон", True, "TQOB"),
    InstrumentConfig("SU26212RMFS9", "ОФЗ 26212", "bond", "RU", "MOEX", "moex_bonds", "SU26212RMFS9", "Доходность", False, "TQOB"),
    InstrumentConfig("IMOEX", "Индекс МосБиржи", "index", "RU", "MOEX Index", "moex_index", "IMOEX", "Рынок РФ", False, "SNDX"),
    InstrumentConfig("BTCUSD", "Bitcoin", "crypto", "Global", "Binance", "binance", "BTCUSDT", "Цена > 90k", True),
    InstrumentConfig("ETHUSD", "Ethereum", "crypto", "Global", "Binance", "binance", "ETHUSDT", "Без алерта"),
    InstrumentConfig("SOLUSD", "Solana", "crypto", "Global", "Binance", "binance", "SOLUSDT", "Альткоины"),
    InstrumentConfig("AAPL", "Apple", "stock", "US", "NASDAQ", "stooq", "aapl.us", "Без алерта", True),
    InstrumentConfig("NVDA", "NVIDIA", "stock", "US", "NASDAQ", "stooq", "nvda.us", "Лидер роста", True),
    InstrumentConfig("MSFT", "Microsoft", "stock", "US", "NASDAQ", "stooq", "msft.us", "Big Tech"),
    InstrumentConfig("SPX", "S&P 500", "index", "US", "INDEX", "stooq", "^spx", "Рынок США"),
    InstrumentConfig("XAUUSD", "Gold Spot", "commodity", "Global", "OTC", "oilpriceapi", "GOLD_USD", "Safe haven", True, "", "gc.f"),
    InstrumentConfig("BRENT", "Brent Crude Oil", "commodity", "Global", "ICE", "oilpriceapi", "BRENT_CRUDE_USD", "Brent", True, "", "bno.us"),
    InstrumentConfig("WTI", "WTI Crude Oil", "commodity", "Global", "NYMEX", "oilpriceapi", "WTI_USD", "Нефть", False, "", "cl.f"),
    InstrumentConfig("URALS", "Urals Crude Oil", "commodity", "Global", "OTC", "oilprice_live_page", "urals-crude-oil-price", "Urals"),
    InstrumentConfig("NG.F", "Natural Gas", "commodity", "Global", "NYMEX", "oilpriceapi", "NATURAL_GAS_USD", "Газ", False, "", "ng.f"),
    InstrumentConfig("SI.F", "Silver Futures", "commodity", "Global", "COMEX", "stooq", "si.f", "Серебро"),
    InstrumentConfig("HG.F", "Copper Futures", "commodity", "Global", "COMEX", "stooq", "hg.f", "Медь"),
    InstrumentConfig("PL.F", "Platinum Futures", "commodity", "Global", "NYMEX", "stooq", "pl.f", "Платина"),
    InstrumentConfig("PA.F", "Palladium Futures", "commodity", "Global", "NYMEX", "stooq", "pa.f", "Палладий"),
    InstrumentConfig("GC.F", "Gold Futures", "commodity", "Global", "COMEX", "stooq", "gc.f", "Золото"),
    InstrumentConfig("PHOR", "ФосАгро", "stock", "RU", "MOEX", "moex_shares", "PHOR", "Удобрения", False, "TQBR"),
    InstrumentConfig("AKRN", "Акрон", "stock", "RU", "MOEX", "moex_shares", "AKRN", "Удобрения", False, "TQBR"),
    InstrumentConfig("NTR", "Nutrien", "stock", "US", "NYSE", "stooq", "ntr.us", "Fertilizers"),
    InstrumentConfig("CF", "CF Industries", "stock", "US", "NYSE", "stooq", "cf.us", "Fertilizers"),
    InstrumentConfig("MOS", "Mosaic", "stock", "US", "NYSE", "stooq", "mos.us", "Fertilizers"),
]

INSTRUMENT_INDEX = {instrument.ticker: instrument for instrument in INSTRUMENTS}
ORDER_MAP = {instrument.ticker: index for index, instrument in enumerate(INSTRUMENTS)}
QUOTES_CACHE: Dict[str, Any] = {"payload": None, "expires_at": 0.0}
DETAIL_CACHE: Dict[str, Dict[str, Any]] = {}
DETAIL_EXTRA_CACHE: Dict[str, Dict[str, Any]] = {}
DETAIL_HISTORY_CACHE: Dict[str, Dict[str, Any]] = {}
DETAIL_NEWS_CACHE: Dict[str, Dict[str, Any]] = {}
SEARCH_CACHE: Dict[str, Dict[str, Any]] = {}
DISCOVERED_INSTRUMENTS: Dict[str, InstrumentConfig] = {}
BINANCE_SYMBOLS_CACHE: Dict[str, Any] = {"items": None, "expires_at": 0.0}
OILPRICE_SEARCH_CACHE: Dict[str, Any] = {"items": None, "expires_at": 0.0}
TINKOFF_BRAND_CACHE: Dict[str, Dict[str, Any]] = {}
LOGO_PROXY_CACHE: Dict[str, Dict[str, Any]] = {}


def build_logo_sources(domain: str = "", logo_path: str = "") -> Dict[str, str]:
    if logo_path:
        return {
            "logo_url": logo_path,
            "logo_fallback_url": logo_path,
        }
    if not domain:
        return {}
    return {
        "logo_url": f"https://logo.clearbit.com/{domain}?size=512",
        "logo_fallback_url": f"https://www.google.com/s2/favicons?domain={domain}&sz=256",
    }

DETAILS: Dict[str, Dict[str, Any]] = {
    "SBER": {"aliases": ["sber", "сбер", "сбербанк"], "indices": ["IMOEX", "MOEX Blue Chip"], "peers": ["GAZP", "LKOH", "YDEX"], "news_query": "Сбербанк", **build_logo_sources(logo_path="/prototype/assets/logos/sber.svg"), "brand_color": "#1db954", "brand_color_2": "#78e08f"},
    "GAZP": {"aliases": ["gazp", "газпром"], "indices": ["IMOEX"], "peers": ["SBER", "LKOH", "ROSN"], "news_query": "Газпром", **build_logo_sources(logo_path="/prototype/assets/logos/gazprom.svg"), "brand_color": "#2f80ed", "brand_color_2": "#8ec5ff"},
    "LKOH": {"aliases": ["lkoh", "лукойл", "lukoil"], "indices": ["IMOEX"], "peers": ["GAZP", "ROSN", "SBER"], "news_query": "ЛУКОЙЛ", **build_logo_sources(logo_path="/prototype/assets/logos/lukoil.svg"), "brand_color": "#d62839", "brand_color_2": "#ffb067"},
    "ROSN": {"aliases": ["rosn", "роснефть"], "indices": ["IMOEX"], "peers": ["GAZP", "LKOH", "SBER"], "news_query": "Роснефть", **build_logo_sources(logo_path="/prototype/assets/logos/rosneft.svg"), "brand_color": "#f2c94c", "brand_color_2": "#7f5b00"},
    "YDEX": {"aliases": ["ydex", "яндекс", "yandex"], "indices": ["IMOEX"], "peers": ["SBER", "AAPL", "MSFT"], "news_query": "Яндекс акции", **build_logo_sources(logo_path="/prototype/assets/logos/yandex.svg"), "brand_color": "#ff4d00", "brand_color_2": "#ffb36b"},
    "LQDT": {"aliases": ["lqdt", "ликвидность", "денежный рынок"], "indices": ["Money Market"], "peers": ["SU26238RMFS4", "SU26212RMFS9", "IMOEX"], "news_query": "LQDT фонд ликвидности", **build_logo_sources(logo_path="/prototype/assets/logos/fund.svg"), "brand_color": "#54d29a", "brand_color_2": "#d7ff6e"},
    "SU26238RMFS4": {"aliases": ["офз", "офз 26238", "su26238rmfs4"], "indices": ["RGBI", "ОФЗ"], "peers": ["SU26212RMFS9", "LQDT", "IMOEX"], "news_query": "ОФЗ 26238", **build_logo_sources(logo_path="/prototype/assets/logos/ofz.svg"), "brand_color": "#15b35f", "brand_color_2": "#f3c85a"},
    "SU26212RMFS9": {"aliases": ["офз", "офз 26212", "su26212rmfs9"], "indices": ["RGBI", "ОФЗ"], "peers": ["SU26238RMFS4", "LQDT", "IMOEX"], "news_query": "ОФЗ 26212", **build_logo_sources(logo_path="/prototype/assets/logos/ofz.svg"), "brand_color": "#15b35f", "brand_color_2": "#f3c85a"},
    "IMOEX": {"aliases": ["imoex", "индекс мосбиржи", "moex index"], "indices": ["MOEX"], "peers": ["SBER", "LKOH", "GAZP"], "news_query": "Индекс МосБиржи", **build_logo_sources(logo_path="/prototype/assets/logos/index.svg"), "brand_color": "#5ba9ff", "brand_color_2": "#ffb46c"},
    "PHOR": {"aliases": ["phor", "фосагро", "удобрения", "fertilizers"], "indices": ["IMOEX"], "peers": ["AKRN", "NTR", "CF"], "news_query": "ФосАгро", **build_logo_sources(logo_path="/prototype/assets/logos/phosagro.svg"), "brand_color": "#16a085", "brand_color_2": "#7be7cf"},
    "AKRN": {"aliases": ["akrn", "акрон", "удобрения", "fertilizers"], "indices": ["IMOEX"], "peers": ["PHOR", "NTR", "CF"], "news_query": "Акрон", **build_logo_sources("acron.ru"), "brand_color": "#7f8c8d", "brand_color_2": "#cfd8dc"},
    "NTR": {"aliases": ["ntr", "nutrien", "fertilizers", "удобрения"], "indices": ["Materials"], "peers": ["CF", "MOS", "PHOR"], "news_query": "Nutrien", **build_logo_sources("nutrien.com"), "brand_color": "#00a86b", "brand_color_2": "#9be15d"},
    "CF": {"aliases": ["cf industries", "fertilizers", "удобрения"], "indices": ["Materials"], "peers": ["NTR", "MOS", "PHOR"], "news_query": "CF Industries", **build_logo_sources("cfindustries.com"), "brand_color": "#2c7be5", "brand_color_2": "#8fd3ff"},
    "MOS": {"aliases": ["mosaic", "fertilizers", "удобрения"], "indices": ["Materials"], "peers": ["NTR", "CF", "PHOR"], "news_query": "Mosaic fertilizer", **build_logo_sources("mosaicco.com"), "brand_color": "#8e44ad", "brand_color_2": "#d2b4ff"},
    "BRENT": {"aliases": ["brent", "brent oil", "нефть brent", "brent crude"], "indices": ["Energy commodities"], "peers": ["WTI", "NG.F", "XAUUSD"], "news_query": "Brent oil"},
    "WTI": {"aliases": ["wti", "oil", "crude", "нефть"], "indices": ["Energy commodities"], "peers": ["BRENT", "NG.F", "XAUUSD"], "news_query": "WTI crude oil"},
    "URALS": {"aliases": ["urals", "уралс", "урал", "neft urals", "нефть urals", "нефть марки urals", "urals crude", "urals oil", "urals spot", "urals spot futures", "российская нефть"], "indices": ["Energy commodities"], "peers": ["BRENT", "WTI", "NG.F"], "history_proxy": ["WTI", "BRENT"], "news_query": "Urals crude oil", "brand_color": "#4e8cff", "brand_color_2": "#ffb35c"},
    "NG.F": {"aliases": ["gas", "natural gas", "газ"], "indices": ["Energy commodities"], "peers": ["BRENT", "WTI"], "news_query": "Natural gas"},
    "XAUUSD": {"aliases": ["gold", "золото", "xau", "xauusd", "gold spot", "metals", "металлы"], "indices": ["Precious metals"], "peers": ["GC.F", "SI.F", "PL.F"], "news_query": "Gold price"},
    "GC.F": {"aliases": ["gold futures", "золото фьючерс", "gc", "gc=f", "металлы"], "indices": ["Precious metals"], "peers": ["XAUUSD", "SI.F", "PL.F"], "news_query": "Gold futures"},
    "SI.F": {"aliases": ["silver", "серебро", "xagusd", "si", "si=f", "metals", "металлы"], "indices": ["Precious metals"], "peers": ["XAUUSD", "GC.F", "PL.F"], "news_query": "Silver price"},
    "HG.F": {"aliases": ["copper", "медь", "hg", "hg=f", "metals", "металлы"], "indices": ["Industrial metals"], "peers": ["PL.F", "PA.F"], "news_query": "Copper price"},
    "PL.F": {"aliases": ["platinum", "платина", "xptusd", "pl", "pl=f", "metals", "металлы"], "indices": ["Precious metals"], "peers": ["PA.F", "XAUUSD"], "news_query": "Platinum price"},
    "PA.F": {"aliases": ["palladium", "палладий", "xpdusd", "pa", "pa=f", "metals", "металлы"], "indices": ["Precious metals"], "peers": ["PL.F", "XAUUSD"], "news_query": "Palladium price"},
    "AAPL": {"aliases": ["aapl", "apple"], "indices": ["S&P 500", "NASDAQ-100"], "peers": ["MSFT", "NVDA"], "news_query": "Apple stock", **build_logo_sources("apple.com"), "brand_color": "#5c6773", "brand_color_2": "#d5d9de"},
    "MSFT": {"aliases": ["msft", "microsoft"], "indices": ["S&P 500", "NASDAQ-100"], "peers": ["AAPL", "NVDA"], "news_query": "Microsoft stock", **build_logo_sources("microsoft.com"), "brand_color": "#00a4ef", "brand_color_2": "#7bdff6"},
    "NVDA": {"aliases": ["nvda", "nvidia"], "indices": ["S&P 500", "NASDAQ-100"], "peers": ["AAPL", "MSFT"], "news_query": "NVIDIA stock", **build_logo_sources("nvidia.com"), "brand_color": "#76b900", "brand_color_2": "#d4fc79"},
    "BTCUSD": {"aliases": ["btc", "bitcoin", "крипта"], "indices": ["Crypto majors"], "peers": ["ETHUSD", "SOLUSD"], "news_query": "Bitcoin", **build_logo_sources(logo_path="/prototype/assets/logos/bitcoin.svg")},
    "ETHUSD": {"aliases": ["eth", "ethereum", "крипта"], "indices": ["Crypto majors"], "peers": ["BTCUSD", "SOLUSD"], "news_query": "Ethereum", **build_logo_sources(logo_path="/prototype/assets/logos/ethereum.svg")},
    "SOLUSD": {"aliases": ["sol", "solana", "крипта"], "indices": ["Crypto majors"], "peers": ["BTCUSD", "ETHUSD"], "news_query": "Solana", **build_logo_sources(logo_path="/prototype/assets/logos/solana.svg")},
}

TYPE_VISUAL_META: Dict[str, Dict[str, str]] = {
    "bond": {**build_logo_sources(logo_path="/prototype/assets/logos/bond.svg"), "brand_color": "#73c8ff", "brand_color_2": "#a78bfa"},
    "crypto": {**build_logo_sources(logo_path="/prototype/assets/logos/crypto.svg"), "brand_color": "#f7931a", "brand_color_2": "#7c5cff"},
    "commodity": {**build_logo_sources(logo_path="/prototype/assets/logos/commodity.svg"), "brand_color": "#42d6b5", "brand_color_2": "#ffb869"},
    "fund": {**build_logo_sources(logo_path="/prototype/assets/logos/fund.svg"), "brand_color": "#54d29a", "brand_color_2": "#d7ff6e"},
    "index": {**build_logo_sources(logo_path="/prototype/assets/logos/index.svg"), "brand_color": "#5ba9ff", "brand_color_2": "#ffb46c"},
}

OFZ_VISUAL_META: Dict[str, str] = {
    **build_logo_sources(logo_path="/prototype/assets/logos/ofz.svg"),
    "brand_color": "#15b35f",
    "brand_color_2": "#f3c85a",
}

ISSUER_VISUAL_META: Dict[str, Dict[str, str]] = {
    "GTLK": {"brand_color": "#5c7cff", "brand_color_2": "#a5bcff"},
    "RUSHYDRO": {"brand_color": "#19b7a0", "brand_color_2": "#9be15d"},
    "RZD": {"brand_color": "#d83a41", "brand_color_2": "#ff9e7d"},
    "VTB": {"brand_color": "#2e63ff", "brand_color_2": "#8db4ff"},
    "SISTEMA": {"brand_color": "#ff6b6b", "brand_color_2": "#ffc56b"},
    "ROSSETI": {"brand_color": "#27ae60", "brand_color_2": "#9fe6b8"},
    "NOVATEK": {"brand_color": "#29a6ff", "brand_color_2": "#9fd9ff"},
    "EUROTRANS": {"brand_color": "#ff7a59", "brand_color_2": "#ffd166"},
}

BOND_ISSUER_MATCHERS = [
    (re.compile(r"\bсбер|sber", re.IGNORECASE), "SBER"),
    (re.compile(r"газпром|gazprom", re.IGNORECASE), "GAZP"),
    (re.compile(r"лукойл|lukoil", re.IGNORECASE), "LKOH"),
    (re.compile(r"роснефт|rosneft", re.IGNORECASE), "ROSN"),
    (re.compile(r"яндекс|yandex", re.IGNORECASE), "YDEX"),
    (re.compile(r"фосагро|phosagro", re.IGNORECASE), "PHOR"),
    (re.compile(r"акрон|acron", re.IGNORECASE), "AKRN"),
    (re.compile(r"русгид|rushydro", re.IGNORECASE), "RUSHYDRO"),
    (re.compile(r"гтлк|gtlk", re.IGNORECASE), "GTLK"),
    (re.compile(r"\bржд\b|rzd", re.IGNORECASE), "RZD"),
    (re.compile(r"\bвтб\b|vtb", re.IGNORECASE), "VTB"),
    (re.compile(r"система|afk", re.IGNORECASE), "SISTEMA"),
    (re.compile(r"россет|rosseti", re.IGNORECASE), "ROSSETI"),
    (re.compile(r"новатэк|novatek", re.IGNORECASE), "NOVATEK"),
    (re.compile(r"евро.?транс|eurotrans", re.IGNORECASE), "EUROTRANS"),
]

GENERATED_LOGO_PALETTES: List[tuple[str, str]] = [
    ("#5b8cff", "#64d2ff"),
    ("#16a085", "#7be7cf"),
    ("#ff7a59", "#ffd166"),
    ("#7c5cff", "#64d2ff"),
    ("#2f80ed", "#8ec5ff"),
    ("#ff6b6b", "#ffc56b"),
]


def get_visual_payload(meta: Dict[str, Any]) -> Dict[str, str]:
    return {
        key: value
        for key, value in {
            "logo_url": meta.get("logo_url"),
            "logo_fallback_url": meta.get("logo_fallback_url"),
            "brand_color": meta.get("brand_color"),
            "brand_color_2": meta.get("brand_color_2"),
        }.items()
        if value
    }


def is_ofz_instrument(instrument: InstrumentConfig) -> bool:
    meta = DETAILS.get(instrument.ticker, {})
    aliases = " ".join(meta.get("aliases", []))
    haystack = f"{instrument.ticker} {instrument.name} {aliases}".lower()
    return instrument.type == "bond" and instrument.country == "RU" and (
        instrument.ticker.upper().startswith("SU") or "офз" in haystack
    )


def extract_logo_initials(name: str, ticker: str) -> str:
    words = re.findall(r"[A-Za-zА-Яа-яЁё0-9]+", name or "")
    initials: List[str] = []
    for word in words:
        char = next((symbol.upper() for symbol in word if symbol.isalpha()), "")
        if char:
            initials.append(char)
        if len(initials) >= 2:
            break

    if len(initials) < 2:
        fallback = re.sub(r"[^A-Za-zА-Яа-яЁё0-9]", "", ticker or "").upper()
        initials.extend(list(fallback[: max(0, 2 - len(initials))]))

    return ("".join(initials[:2]) or (ticker or "--")[:2].upper()).strip()


def build_generated_logo_data_uri(text: str, color_a: str, color_b: str) -> str:
    svg = f"""
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="{color_a}" />
      <stop offset="100%" stop-color="{color_b}" />
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="30" fill="url(#g)" />
  <circle cx="40" cy="34" r="28" fill="rgba(255,255,255,0.16)" />
  <circle cx="102" cy="104" r="34" fill="rgba(10,16,24,0.12)" />
  <text x="64" y="74" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="700" fill="white">{text}</text>
</svg>
""".strip()
    return f"data:image/svg+xml;charset=utf-8,{quote(svg)}"


def is_dark_color(hex_color: str) -> bool:
    hex_color = hex_color.lstrip("#")
    if len(hex_color) != 6:
        return False
    r = int(hex_color[0:2], 16)
    g = int(hex_color[2:4], 16)
    b = int(hex_color[4:6], 16)
    luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
    return luminance < 0.55


def build_logo_svg_bytes(text: str, color_a: str, color_b: str, text_fill: str = "white") -> bytes:
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="{color_a}" />
      <stop offset="100%" stop-color="{color_b}" />
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="30" fill="url(#g)" />
  <circle cx="40" cy="34" r="28" fill="rgba(255,255,255,0.16)" />
  <circle cx="102" cy="104" r="34" fill="rgba(10,16,24,0.12)" />
  <text x="64" y="74" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="700" fill="{text_fill}">{text}</text>
</svg>"""
    return svg.encode("utf-8")


def lighten_hex_color(hex_color: str, factor: float = 0.4) -> str:
    hex_color = hex_color.lstrip("#")
    if len(hex_color) != 6:
        return "#5b8cff"
    r = int(hex_color[0:2], 16)
    g = int(hex_color[2:4], 16)
    b = int(hex_color[4:6], 16)
    r = min(255, int(r + (255 - r) * factor))
    g = min(255, int(g + (255 - g) * factor))
    b = min(255, int(b + (255 - b) * factor))
    return f"#{r:02x}{g:02x}{b:02x}"


TINKOFF_API_ENDPOINTS: Dict[str, str] = {
    "stock": "https://api.tinkoff.ru/trading/stocks/get",
    "bond": "https://api.tinkoff.ru/trading/bonds/get",
    "fund": "https://api.tinkoff.ru/trading/etfs/get",
    "currency": "https://api.tinkoff.ru/trading/currencies/get",
    "index": "https://api.tinkoff.ru/trading/indices/get",
    "commodity": "https://api.tinkoff.ru/trading/currencies/get",
}


def get_tinkoff_brand(ticker: str) -> Dict[str, str]:
    cached = TINKOFF_BRAND_CACHE.get(ticker)
    if cached is not None:
        return cached

    brand: Dict[str, str] = {}
    for ep_type, endpoint_url in TINKOFF_API_ENDPOINTS.items():
        try:
            url = f"{endpoint_url}?ticker={quote_plus(ticker)}&appName=web&appVersion=1&platform=web"
            data = http_get_json(url)
            symbol = data.get("payload", {}).get("symbol", {})
            logo_name = symbol.get("logoName")
            color = symbol.get("color")
            if logo_name or color:
                brand["logoName"] = logo_name or ""
                brand["color"] = color or ""
                brand["color_2"] = lighten_hex_color(color) if color else ""
                break
        except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError):
            continue

    TINKOFF_BRAND_CACHE[ticker] = brand
    return brand


def build_generated_visual(
    name: str,
    ticker: str,
    instrument_type: str = "",
    preferred_color_a: str = "",
    preferred_color_b: str = "",
) -> Dict[str, str]:
    if preferred_color_a and preferred_color_b:
        color_a, color_b = preferred_color_a, preferred_color_b
    else:
        seed = f"{ticker}:{name}:{instrument_type}"
        palette_index = sum(ord(char) for char in seed) % len(GENERATED_LOGO_PALETTES)
        color_a, color_b = GENERATED_LOGO_PALETTES[palette_index]
    logo = build_generated_logo_data_uri(extract_logo_initials(name, ticker), color_a, color_b)
    return {
        "logo_url": logo,
        "logo_fallback_url": logo,
        "brand_color": color_a,
        "brand_color_2": color_b,
    }


def ensure_visual_logo(meta: Dict[str, Any], name: str, ticker: str, instrument_type: str = "") -> Dict[str, str]:
    base = get_visual_payload(meta)
    if base.get("logo_url") or base.get("logo_fallback_url"):
        return base
    brand = get_tinkoff_brand(ticker)
    preferred_color = base.get("brand_color", "") or brand.get("color", "")
    preferred_color_2 = base.get("brand_color_2", "") or brand.get("color_2", "")
    logo_name = brand.get("logoName", "")
    if logo_name:
        logo_url = f"/api/logo?ticker={quote(ticker)}"
        return {
            "logo_url": logo_url,
            "logo_fallback_url": logo_url,
            "brand_color": preferred_color,
            "brand_color_2": preferred_color_2,
        }
    generated = build_generated_visual(
        name,
        ticker,
        instrument_type,
        preferred_color,
        preferred_color_2,
    )
    return {
        **generated,
        **base,
    }


def infer_instrument_visuals(instrument: InstrumentConfig) -> Dict[str, str]:
    meta = DETAILS.get(instrument.ticker, {})
    explicit_visuals = ensure_visual_logo(meta, instrument.name, instrument.ticker, instrument.type)
    if explicit_visuals:
        return explicit_visuals

    if is_ofz_instrument(instrument):
        return ensure_visual_logo(OFZ_VISUAL_META, instrument.name, instrument.ticker, instrument.type)

    if instrument.type == "bond":
        haystack = " ".join([instrument.ticker, instrument.name]).lower()
        for pattern, visual_key in BOND_ISSUER_MATCHERS:
            if not pattern.search(haystack):
                continue
            if visual_key in DETAILS:
                matched = ensure_visual_logo(DETAILS[visual_key], instrument.name, instrument.ticker, instrument.type)
            else:
                matched = ensure_visual_logo(ISSUER_VISUAL_META.get(visual_key, {}), instrument.name, instrument.ticker, instrument.type)
            if matched:
                return matched
        return build_generated_visual(instrument.name, instrument.ticker, instrument.type)

    type_visuals = ensure_visual_logo(TYPE_VISUAL_META.get(instrument.type, {}), instrument.name, instrument.ticker, instrument.type)
    if type_visuals:
        return type_visuals

    return {}


def build_instrument_identity(instrument: InstrumentConfig) -> Dict[str, Any]:
    meta = DETAILS.get(instrument.ticker, {})
    visuals = infer_instrument_visuals(instrument)
    return {
        "aliases": meta.get("aliases", []),
        "logoUrl": visuals.get("logo_url"),
        "logoFallbackUrl": visuals.get("logo_fallback_url"),
        "brandColor": visuals.get("brand_color"),
        "brandColor2": visuals.get("brand_color_2"),
    }


class VisibleTextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.parts: List[str] = []

    def handle_data(self, data: str) -> None:
        text = data.strip()
        if text:
            self.parts.append(text)


def extract_visible_text(html: str) -> str:
    parser = VisibleTextExtractor()
    parser.feed(html)
    return "\n".join(parser.parts)


def fetch_tinkoff_logo(logo_name: str) -> bytes | None:
    url = f"https://invest-brands.cdn-tinkoff.ru/brands/{logo_name}"
    request = Request(url, headers={
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
        "Referer": "https://www.tinkoff.ru/",
        "Origin": "https://www.tinkoff.ru",
    })
    try:
        with urlopen(request, timeout=HTTP_REQUEST_TIMEOUT) as response:
            return response.read()
    except (URLError, TimeoutError, OSError):
        return None


def http_get_json(url: str) -> Any:
    request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    last_error: Exception | None = None
    for attempt in range(2):
        try:
            with urlopen(request, timeout=HTTP_REQUEST_TIMEOUT) as response:
                return json.load(response)
        except (URLError, TimeoutError, OSError, json.JSONDecodeError) as exc:
            last_error = exc
            if attempt == 0:
                time.sleep(HTTP_RETRY_DELAY)
                continue
            raise URLError(str(exc)) from exc
    raise URLError(str(last_error or f"Failed to fetch JSON: {url}"))


def http_get_text(url: str) -> str:
    request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    last_error: Exception | None = None
    for attempt in range(2):
        try:
            with urlopen(request, timeout=HTTP_REQUEST_TIMEOUT) as response:
                return response.read().decode("utf-8", "ignore")
        except (URLError, TimeoutError, OSError) as exc:
            last_error = exc
            if attempt == 0:
                time.sleep(HTTP_RETRY_DELAY)
                continue
            raise URLError(str(exc)) from exc
    raise URLError(str(last_error or f"Failed to fetch text: {url}"))


def get_first_row_mapping(section: Dict[str, Any]) -> Dict[str, Any]:
    columns = section.get("columns") or []
    rows = section.get("data") or []
    if not columns or not rows:
        return {}
    return dict(zip(columns, rows[0]))


def pick_first_value(*values: Any) -> Any:
    for value in values:
        if value not in (None, ""):
            return value
    return None


def compute_change_metrics(
    current_value: Any,
    previous_value: Any,
    fallback_percent: Any = 0.0,
) -> tuple[float, float]:
    current = parse_display_price(current_value)
    previous = parse_display_price(previous_value)
    if current is not None and previous not in (None, 0):
        amount = current - previous
        percent = (amount / previous) * 100
        return round(percent, 2), round(amount, 2)

    fallback = round(float(fallback_percent or 0), 2)
    amount = round((current or 0.0) * fallback / 100.0, 2)
    return fallback, amount


def parse_stooq_daily_rows(csv_text: str) -> List[Dict[str, Any]]:
    rows: List[Dict[str, Any]] = []
    lines = [line.strip() for line in csv_text.strip().splitlines() if line.strip()]
    if len(lines) <= 1:
        return rows

    for line in lines[1:]:
        parts = line.split(",")
        if len(parts) < 5 or any(part == "N/D" for part in parts[:5]):
            continue
        rows.append(
            {
                "date": parts[0],
                "open": float(parts[1]),
                "high": float(parts[2]),
                "low": float(parts[3]),
                "close": float(parts[4]),
                "volume": float(parts[5]) if len(parts) > 5 and parts[5] not in {"", "N/D"} else 0.0,
            }
        )
    return rows


def fetch_stooq_daily_latest(symbol: str) -> Dict[str, Any]:
    rows = parse_stooq_daily_rows(http_get_text(f"https://stooq.com/q/d/l/?s={symbol}&i=d"))
    if not rows:
        raise ValueError(f"No data for {symbol}")
    return rows[-1]


def get_yahoo_symbol(stooq_symbol: str) -> str | None:
    normalized = stooq_symbol.lower()
    mapping = {
        "^spx": "^GSPC",
        "gc.f": "GC=F",
        "si.f": "SI=F",
        "hg.f": "HG=F",
        "pl.f": "PL=F",
        "pa.f": "PA=F",
        "cl.f": "CL=F",
        "ng.f": "NG=F",
        "bno.us": "BNO",
    }
    if normalized.endswith(".us"):
        return stooq_symbol[:-3].upper()
    return mapping.get(normalized)


def normalize_timeframe(timeframe: str) -> str:
    return timeframe if timeframe in TIMEFRAME_CONFIG else DEFAULT_HISTORY_TIMEFRAME


def get_timeframe_config(timeframe: str) -> Dict[str, Any]:
    return TIMEFRAME_CONFIG[normalize_timeframe(timeframe)]


def merge_history_chunk(chunk: List[Dict[str, Any]]) -> Dict[str, Any]:
    first = chunk[0]
    last = chunk[-1]
    return {
        "date": last["date"],
        "open": round(float(first["open"]), 2),
        "high": round(max(float(item["high"]) for item in chunk), 2),
        "low": round(min(float(item["low"]) for item in chunk), 2),
        "close": round(float(last["close"]), 2),
    }


def aggregate_history_points(history: List[Dict[str, Any]], bucket_size: int) -> List[Dict[str, Any]]:
    if bucket_size <= 1 or len(history) <= 1:
        return history

    aggregated: List[Dict[str, Any]] = []
    for end in range(len(history), 0, -bucket_size):
        start = max(0, end - bucket_size)
        aggregated.append(merge_history_chunk(history[start:end]))
    return list(reversed(aggregated))


def finalize_history_series(
    history: List[Dict[str, Any]],
    aggregate: int = 1,
    max_points: int = HISTORY_MAX_POINTS,
) -> List[Dict[str, Any]]:
    prepared = aggregate_history_points(history, aggregate)
    return prepared[-max_points:] if max_points else prepared


def fetch_yahoo_chart_payload(symbol: str, range_value: str, interval: str = "1d") -> Dict[str, Any]:
    encoded_symbol = quote_plus(symbol)
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{encoded_symbol}?range={range_value}&interval={interval}&includePrePost=false"
    data = http_get_json(url)
    result = (data.get("chart", {}).get("result") or [None])[0]
    if not result:
        raise ValueError(f"No Yahoo data for {symbol}")
    return result


def fetch_yahoo_quote(instrument: InstrumentConfig, yahoo_symbol: str) -> Dict[str, Any]:
    result = fetch_yahoo_chart_payload(yahoo_symbol, "5d", "1d")
    meta = result.get("meta", {})
    quotes = (result.get("indicators", {}).get("quote") or [{}])[0]
    closes = [value for value in quotes.get("close", []) if value is not None]
    current_price = meta.get("regularMarketPrice") or (closes[-1] if closes else None)
    previous_close = meta.get("chartPreviousClose") or meta.get("previousClose")
    if current_price is None:
        raise ValueError(f"No Yahoo quote for {yahoo_symbol}")

    change, change_amount = compute_change_metrics(current_price, previous_close)
    volume_raw = meta.get("regularMarketVolume") or 0
    volume_value = round(float(volume_raw or 0) / 1_000_000_000, 2)
    name = meta.get("shortName") or instrument.name

    if instrument.type in {"stock", "index"}:
        price = f"${float(current_price):,.2f}" if instrument.country == "US" else f"{float(current_price):,.2f}"
    else:
        price = f"${float(current_price):,.2f}"

    return {
      "ticker": instrument.ticker,
      "name": name,
      "type": instrument.type,
      "country": instrument.country,
      "market": instrument.market,
      "price": price,
      "change": change,
      "changeAmount": change_amount,
      "volume": volume_value,
      "alert": instrument.alert,
      "favorite": instrument.favorite,
      "source": f"Yahoo Finance ({yahoo_symbol})",
      **build_instrument_identity(instrument),
    }


def fetch_yahoo_history(instrument: InstrumentConfig, yahoo_symbol: str, timeframe: str = DEFAULT_HISTORY_TIMEFRAME) -> List[Dict[str, Any]]:
    config = get_timeframe_config(timeframe)
    result = fetch_yahoo_chart_payload(
        yahoo_symbol,
        str(config.get("yahoo_range", "6mo")),
        str(config.get("yahoo_interval", "1d")),
    )
    quotes = (result.get("indicators", {}).get("quote") or [{}])[0]
    timestamps = result.get("timestamp") or []
    history: List[Dict[str, Any]] = []

    for offset, timestamp in enumerate(timestamps):
        open_value = (quotes.get("open") or [None])[offset]
        high_value = (quotes.get("high") or [None])[offset]
        low_value = (quotes.get("low") or [None])[offset]
        close_value = (quotes.get("close") or [None])[offset]
        if None in {open_value, high_value, low_value, close_value}:
            continue
        history.append(
            normalize_history_point(
                datetime.utcfromtimestamp(timestamp).isoformat(timespec="minutes"),
                float(open_value),
                float(high_value),
                float(low_value),
                float(close_value),
                instrument,
            )
        )
    return finalize_history_series(
        history,
        int(config.get("yahoo_aggregate", 1)),
        int(config.get("max_points", HISTORY_MAX_POINTS)),
    )


def fetch_quotes_batch(instruments: List[InstrumentConfig]) -> Dict[str, Dict[str, Any]]:
    if not instruments:
        return {}

    results: Dict[str, Dict[str, Any]] = {}
    with ThreadPoolExecutor(max_workers=min(8, len(instruments))) as executor:
        futures = {executor.submit(fetch_instrument, instrument): instrument for instrument in instruments}
        for future in as_completed(futures):
            instrument = futures[future]
            try:
                results[instrument.ticker] = future.result()
            except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError):
                continue
    return results


def normalize_history_point(
    date: str,
    open_value: float,
    high_value: float,
    low_value: float,
    close_value: float,
    instrument: InstrumentConfig,
) -> Dict[str, Any]:
    scale = 10.0 if instrument.type == "bond" else 1.0
    return {
        "date": date,
        "open": round(open_value * scale, 2),
        "high": round(high_value * scale, 2),
        "low": round(low_value * scale, 2),
        "close": round(close_value * scale, 2),
    }


def parse_display_price(value: Any) -> float | None:
    if value is None:
        return None
    if isinstance(value, (int, float)):
        return float(value)

    cleaned = str(value).replace("\u00a0", "").replace(" ", "")
    if "," in cleaned and "." not in cleaned:
        cleaned = cleaned.replace(",", ".")
    else:
        cleaned = cleaned.replace(",", "")

    match = re.search(r"-?\d+(?:\.\d+)?", cleaned)
    if not match:
        return None
    return float(match.group(0))


def shift_history_series(
    history: List[Dict[str, Any]],
    offset: float,
) -> List[Dict[str, Any]]:
    shifted: List[Dict[str, Any]] = []
    for row in history:
        open_value = max(float(row["open"]) + offset, 0.0)
        high_value = max(float(row["high"]) + offset, 0.0)
        low_value = max(float(row["low"]) + offset, 0.0)
        close_value = max(float(row["close"]) + offset, 0.0)
        shifted.append(
            {
                "date": row["date"],
                "open": round(open_value, 2),
                "high": round(max(high_value, open_value, close_value), 2),
                "low": round(min(low_value, open_value, close_value), 2),
                "close": round(close_value, 2),
            }
        )
    return shifted


def fetch_proxy_history_from_peers(
    instrument: InstrumentConfig,
    peer_tickers: List[str],
    timeframe: str = DEFAULT_HISTORY_TIMEFRAME,
) -> List[Dict[str, Any]]:
    quote_map = get_cached_quote_map()
    target_quote = quote_map.get(instrument.ticker)
    if not target_quote:
        target_quote = fetch_instrument(instrument)
    target_price = parse_display_price(target_quote.get("price"))
    if target_price is None:
        raise ValueError(f"No proxy anchor price for {instrument.ticker}")

    for peer_ticker in peer_tickers:
        try:
            peer_instrument = resolve_instrument(peer_ticker)
        except KeyError:
            continue

        try:
            peer_history = fetch_history(peer_instrument, timeframe)
            if not peer_history:
                continue

            peer_quote = quote_map.get(peer_ticker) or fetch_instrument(peer_instrument)
            peer_price = parse_display_price(peer_quote.get("price")) or float(peer_history[-1]["close"])
            history_anchor = float(peer_history[-1]["close"])
            if peer_price > 0 and abs(history_anchor - peer_price) / peer_price > 0.35:
                continue
            return shift_history_series(peer_history, target_price - peer_price)
        except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError):
            continue

    raise ValueError(f"No proxy history for {instrument.ticker}")


def resolve_instrument(ticker: str) -> InstrumentConfig:
    instrument = INSTRUMENT_INDEX.get(ticker) or DISCOVERED_INSTRUMENTS.get(ticker)
    if not instrument:
        raise KeyError(f"Unknown ticker: {ticker}")
    return instrument


def get_cached_quote_map() -> Dict[str, Dict[str, Any]]:
    payload = QUOTES_CACHE.get("payload")
    if not payload:
        return {}
    return {item["ticker"]: item for item in payload.get("items", [])}


def infer_alert_label(instrument_type: str, market: str) -> str:
    labels = {
        "stock": "Акция",
        "bond": "Облигация",
        "crypto": "Крипта",
        "commodity": "Сырье",
        "currency": "Валюта",
        "index": "Индекс",
        "fund": "Фонд",
    }
    return labels.get(instrument_type, market or "Инструмент")


def format_search_item(instrument: InstrumentConfig, quote: Dict[str, Any] | None = None) -> Dict[str, Any]:
    base = {
        "ticker": instrument.ticker,
        "name": instrument.name,
        "type": instrument.type,
        "country": instrument.country,
        "market": instrument.market,
        "price": "—",
        "change": 0.0,
        "changeAmount": None,
        "volume": 0.0,
        "alert": instrument.alert or infer_alert_label(instrument.type, instrument.market),
        "favorite": instrument.favorite,
        "source": instrument.market,
        **build_instrument_identity(instrument),
    }
    if quote:
        base.update(quote)
        base["ticker"] = instrument.ticker
        base["name"] = instrument.name
        base["type"] = instrument.type
        base["country"] = instrument.country
        base["market"] = instrument.market
    return base


def normalize_search_text(value: str) -> str:
    cleaned = value.lower().replace("ё", "е")
    cleaned = re.sub(r"[^0-9a-zа-я]+", " ", cleaned, flags=re.IGNORECASE)
    return re.sub(r"\s+", " ", cleaned).strip()


def compact_search_text(value: str) -> str:
    return normalize_search_text(value).replace(" ", "")


def build_search_skeleton(value: str) -> str:
    compact = compact_search_text(value)
    return re.sub(r"[aeiouyаеёиоуыэюя]", "", compact, flags=re.IGNORECASE)


def score_search_token(token: str, value: str) -> int:
    normalized_value = normalize_search_text(value)
    if not normalized_value:
        return 0

    compact_value = normalized_value.replace(" ", "")
    skeleton_value = build_search_skeleton(normalized_value)
    best = 0

    for word in normalized_value.split():
        if token == word:
            best = max(best, 180)
            continue
        if word.startswith(token):
            best = max(best, 160 - min(18, len(word) - len(token)))
            continue
        if token in word:
            coverage_bonus = int((len(token) / len(word)) * 15)
            best = max(best, 100 + coverage_bonus - min(20, word.index(token)))

    if token == compact_value:
        best = max(best, 170)
    elif compact_value.startswith(token):
        best = max(best, 132 - min(18, len(compact_value) - len(token)))
    elif token in compact_value:
        best = max(best, 92 - min(18, compact_value.index(token)))

    skeleton_token = build_search_skeleton(token)
    if len(skeleton_token) >= 3 and skeleton_value:
        if skeleton_token == skeleton_value:
            best = max(best, 88)
        elif skeleton_value.startswith(skeleton_token):
            best = max(best, 76 - min(12, len(skeleton_value) - len(skeleton_token)))
        elif skeleton_token in skeleton_value:
            best = max(best, 62 - min(10, skeleton_value.index(skeleton_token)))

    return max(best, 0)


def search_match_score(query: str, values: List[str]) -> int:
    query_tokens = [token for token in normalize_search_text(query).split() if token]
    if not query_tokens:
        return 0

    total = 0
    for token in query_tokens:
        token_best = max((score_search_token(token, value) for value in values if value), default=0)
        if token_best <= 0:
            return 0
        total += token_best
    return total


def matches_query_tokens(query: str, values: List[str]) -> bool:
    return search_match_score(query, values) > 0


def get_search_values_for_instrument(instrument: InstrumentConfig) -> List[str]:
    meta = DETAILS.get(instrument.ticker, {})
    return [
        instrument.ticker,
        instrument.name,
        *meta.get("aliases", []),
    ]


def get_search_rank_for_instrument(query: str, instrument: InstrumentConfig) -> int:
    board_bonus = {
        "TQBR": 18,
        "TQTF": 16,
        "TQOB": 15,
        "TQCB": 14,
        "CETS": 12,
        "SNDX": 11,
    }.get(instrument.board, 0)
    local_bonus = 40 if instrument.ticker in INSTRUMENT_INDEX else 0
    normalized_query = normalize_search_text(query)
    exact_bonus = 0
    if normalized_query == instrument.ticker.lower():
        exact_bonus = 50
    elif any(normalized_query == alias.lower() for alias in DETAILS.get(instrument.ticker, {}).get("aliases", [])):
        exact_bonus = 40
    return search_match_score(query, get_search_values_for_instrument(instrument)) + board_bonus + local_bonus + exact_bonus


def iter_moex_board_variants(instrument: InstrumentConfig) -> List[InstrumentConfig]:
    if instrument.source not in {"moex_shares", "moex_bonds"}:
        return [instrument]

    defaults = ["TQBR"]
    if instrument.type == "bond":
        defaults = ["TQCB", "TQOB"]
    elif instrument.type == "fund":
        defaults = ["TQTF", "TQBR"]

    variants: List[InstrumentConfig] = []
    seen: set[str] = set()
    for board in [instrument.board, *defaults]:
        board_id = board or defaults[0]
        if board_id in seen:
            continue
        seen.add(board_id)
        variants.append(replace(instrument, board=board_id))
    return variants


def fetch_moex_candle_rows(
    instrument: InstrumentConfig,
    interval: int,
    from_date: datetime.date,
    till_date: datetime.date,
) -> List[Dict[str, Any]]:
    if instrument.source == "moex_currency":
        url_root = (
            f"https://iss.moex.com/iss/engines/currency/markets/selt/boards/{instrument.board or 'CETS'}/securities/"
            f"{instrument.source_symbol}/candles.json"
        )
    elif instrument.source == "moex_index":
        url_root = (
            f"https://iss.moex.com/iss/engines/stock/markets/index/boards/{instrument.board or 'SNDX'}/securities/"
            f"{instrument.source_symbol}/candles.json"
        )
    else:
        market = "shares" if instrument.source == "moex_shares" else "bonds"
        url_root = (
            f"https://iss.moex.com/iss/engines/stock/markets/{market}/boards/{instrument.board}/securities/"
            f"{instrument.source_symbol}/candles.json"
        )

    rows: List[Dict[str, Any]] = []
    start = 0
    while True:
        data = http_get_json(
            f"{url_root}?iss.meta=off&from={from_date.isoformat()}&till={till_date.isoformat()}&interval={interval}&start={start}"
        )
        candles = data.get("candles", {})
        columns = candles.get("columns") or []
        page_rows = candles.get("data") or []
        if not columns or not page_rows:
            break

        rows.extend(dict(zip(columns, row)) for row in page_rows)
        if len(page_rows) < 100:
            break
        start += len(page_rows)

    return rows


def fetch_moex_history_once(instrument: InstrumentConfig, timeframe: str) -> List[Dict[str, Any]]:
    config = get_timeframe_config(timeframe)
    lookback = config.get("moex_lookback") or timedelta(days=HISTORY_LOOKBACK_DAYS)
    today = datetime.utcnow()
    rows = fetch_moex_candle_rows(
        instrument,
        int(config.get("moex_interval", 24)),
        (today - lookback).date(),
        today.date(),
    )

    history: List[Dict[str, Any]] = []
    for item in rows:
        close_raw = item.get("close")
        if close_raw is None:
            continue
        history.append(
            normalize_history_point(
                str(item.get("begin") or item.get("end") or ""),
                float(item.get("open") or close_raw),
                float(item.get("high") or close_raw),
                float(item.get("low") or close_raw),
                float(close_raw),
                instrument,
            )
        )

    return finalize_history_series(
        history,
        int(config.get("moex_aggregate", 1)),
        int(config.get("max_points", HISTORY_MAX_POINTS)),
    )


def fetch_moex_history(instrument: InstrumentConfig, timeframe: str) -> List[Dict[str, Any]]:
    last_error: Exception | None = None
    for variant in iter_moex_board_variants(instrument):
        try:
            history = fetch_moex_history_once(variant, timeframe)
            if history:
                return history
        except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError) as exc:
            last_error = exc
            continue

    if last_error:
        raise last_error
    return []


def fetch_binance_history(instrument: InstrumentConfig, timeframe: str) -> List[Dict[str, Any]]:
    config = get_timeframe_config(timeframe)
    limit = int(config.get("binance_limit", HISTORY_MAX_POINTS))
    rows = http_get_json(
        f"https://api.binance.com/api/v3/klines?symbol={instrument.source_symbol}&interval={config.get('binance_interval', '1d')}&limit={limit}"
    )
    history = [
        normalize_history_point(
            datetime.utcfromtimestamp(row[0] / 1000).isoformat(timespec="minutes"),
            float(row[1]),
            float(row[2]),
            float(row[3]),
            float(row[4]),
            instrument,
        )
        for row in rows
    ]
    return finalize_history_series(
        history,
        int(config.get("binance_aggregate", 1)),
        int(config.get("max_points", HISTORY_MAX_POINTS)),
    )


def fetch_stooq_history(instrument: InstrumentConfig, timeframe: str) -> List[Dict[str, Any]]:
    yahoo_symbol = get_yahoo_symbol(instrument.source_symbol)
    if yahoo_symbol:
        try:
            return fetch_yahoo_history(instrument, yahoo_symbol, timeframe)
        except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError):
            pass

    config = get_timeframe_config(timeframe)
    rows = parse_stooq_daily_rows(http_get_text(f"https://stooq.com/q/d/l/?s={instrument.source_symbol}&i=d"))
    history = [
        normalize_history_point(row["date"], row["open"], row["high"], row["low"], row["close"], instrument)
        for row in rows
    ]
    return finalize_history_series(
        history,
        int(config.get("fallback_aggregate", 1)),
        int(config.get("max_points", HISTORY_MAX_POINTS)),
    )


def fetch_moex_once(instrument: InstrumentConfig) -> Dict[str, Any]:
    market = "shares" if instrument.source == "moex_shares" else "bonds"
    url = (
        f"https://iss.moex.com/iss/engines/stock/markets/{market}/boards/{instrument.board}/securities/"
        f"{instrument.source_symbol}.json?iss.meta=off&iss.only=marketdata,securities"
    )
    data = http_get_json(url)

    market_map = get_first_row_mapping(data.get("marketdata", {}))
    security_map = get_first_row_mapping(data.get("securities", {}))
    if not market_map and not security_map:
        raise ValueError(f"No data for {instrument.source_symbol}")

    last = pick_first_value(
        market_map.get("LAST"),
        market_map.get("MARKETPRICE"),
        market_map.get("WAPRICE"),
        market_map.get("LCURRENTPRICE"),
        security_map.get("PREVWAPRICE"),
        security_map.get("PREVLEGALCLOSEPRICE"),
        security_map.get("PREVPRICE"),
    )
    fallback_change = pick_first_value(
        market_map.get("LASTCHANGEPRCNT"),
        market_map.get("WAPTOPREVWAPRICEPRCNT"),
        market_map.get("CHANGE"),
        security_map.get("CHANGE"),
        0,
    )
    volume_raw = pick_first_value(market_map.get("VALTODAY_RUR"), market_map.get("VALTODAY"), 0)
    volume_billions = round(float(volume_raw or 0) / 1_000_000_000, 2)

    if instrument.type == "bond":
        facevalue = float(security_map.get("FACEVALUE") or 1000)
        accrued = float(security_map.get("ACCRUEDINT") or 0)
        percent_price = float(last or 0)
        rub_price = (percent_price / 100.0) * facevalue
        display_price = rub_price
        price_text = f"{display_price:.2f} ₽"
        previous_percent_price = pick_first_value(
            security_map.get("PREVWAPRICE"),
            security_map.get("PREVLEGALCLOSEPRICE"),
            security_map.get("PREVPRICE"),
        )
        previous_rub_price = None if previous_percent_price in (None, "") else (float(previous_percent_price) / 100.0) * facevalue
        change, change_amount = compute_change_metrics(display_price, previous_rub_price, fallback_change)
    else:
        price_text = f"{float(last):.2f} ₽" if last is not None else "n/a"
        previous_close = pick_first_value(
            security_map.get("PREVWAPRICE"),
            security_map.get("PREVLEGALCLOSEPRICE"),
            security_map.get("PREVPRICE"),
            market_map.get("PREVPRICE"),
        )
        change, change_amount = compute_change_metrics(last, previous_close, fallback_change)

    result: Dict[str, Any] = {
      "ticker": instrument.ticker,
      "name": security_map.get("SHORTNAME") or instrument.name,
      "type": instrument.type,
      "country": instrument.country,
      "market": instrument.market,
      "price": price_text,
      "change": change,
      "changeAmount": change_amount,
      "volume": volume_billions,
      "alert": instrument.alert,
      "favorite": instrument.favorite,
      "source": "MOEX ISS",
      **build_instrument_identity(instrument),
    }

    if instrument.type == "bond":
        result["yield"] = round(float(pick_first_value(market_map.get("YIELD"), security_map.get("YIELDATPREVWAPRICE"), security_map.get("EFFECTIVEYIELD"), 0) or 0), 2)
        result["couponDate"] = security_map.get("NEXTCOUPON")
        result["maturityDate"] = security_map.get("MATDATE")
        result["faceValue"] = float(security_map.get("FACEVALUE") or 1000)
        result["accruedInt"] = round(float(security_map.get("ACCRUEDINT") or 0), 2)
        result["percentPrice"] = round(float(last or 0), 3)

    return result


def fetch_moex(instrument: InstrumentConfig) -> Dict[str, Any]:
    last_error: Exception | None = None
    for variant in iter_moex_board_variants(instrument):
        try:
            return fetch_moex_once(variant)
        except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError) as exc:
            last_error = exc
            continue

    if last_error:
        raise last_error
    raise ValueError(f"No data for {instrument.source_symbol}")


def fetch_moex_currency(instrument: InstrumentConfig) -> Dict[str, Any]:
    url = (
        f"https://iss.moex.com/iss/engines/currency/markets/selt/boards/{instrument.board or 'CETS'}/securities/"
        f"{instrument.source_symbol}.json?iss.meta=off&iss.only=marketdata,securities"
    )
    data = http_get_json(url)

    market_map = get_first_row_mapping(data.get("marketdata", {}))
    security_map = get_first_row_mapping(data.get("securities", {}))
    if not market_map and not security_map:
        raise ValueError(f"No data for {instrument.source_symbol}")

    last = pick_first_value(market_map.get("LAST"), market_map.get("MARKETPRICE"), security_map.get("PREVPRICE"))
    fallback_change = pick_first_value(market_map.get("LASTCHANGEPRCNT"), 0)
    volume_raw = pick_first_value(market_map.get("VALTODAY_RUR"), market_map.get("VALTODAY"), 0)
    volume_billions = round(float(volume_raw or 0) / 1_000_000_000, 2)
    price_value = float(last or 0)
    previous_close = pick_first_value(security_map.get("PREVPRICE"), market_map.get("PREVPRICE"))
    change, change_amount = compute_change_metrics(price_value, previous_close, fallback_change)
    currency_id = security_map.get("CURRENCYID") or "RUB"
    price_text = f"{price_value:.4f} ₽" if currency_id == "RUB" else f"{price_value:.4f} {currency_id}"

    return {
      "ticker": instrument.ticker,
      "name": security_map.get("SHORTNAME") or instrument.name,
      "type": instrument.type,
      "country": instrument.country,
      "market": instrument.market,
      "price": price_text,
      "change": change,
      "changeAmount": change_amount,
      "volume": volume_billions,
      "alert": instrument.alert,
      "favorite": instrument.favorite,
      "source": "MOEX FX",
      **build_instrument_identity(instrument),
    }


def fetch_moex_index(instrument: InstrumentConfig) -> Dict[str, Any]:
    url = (
        f"https://iss.moex.com/iss/engines/stock/markets/index/boards/{instrument.board or 'SNDX'}/securities/"
        f"{instrument.source_symbol}.json?iss.meta=off&iss.only=marketdata,securities"
    )
    data = http_get_json(url)

    market_map = get_first_row_mapping(data.get("marketdata", {}))
    security_map = get_first_row_mapping(data.get("securities", {}))
    if not market_map and not security_map:
        raise ValueError(f"No data for {instrument.source_symbol}")

    last = pick_first_value(market_map.get("CURRENTVALUE"), market_map.get("LASTVALUE"), market_map.get("OPENVALUE"), security_map.get("CURRENTVALUE"), 0)
    fallback_change = pick_first_value(market_map.get("LASTCHANGEPRC"), 0)
    volume_raw = pick_first_value(market_map.get("VALTODAY"), 0)
    volume_billions = round(float(volume_raw or 0) / 1_000_000_000, 2)
    previous_close = pick_first_value(security_map.get("PREVPRICE"), market_map.get("PREVPRICE"), market_map.get("PREVVALUE"))
    change, change_amount = compute_change_metrics(last, previous_close, fallback_change)

    return {
      "ticker": instrument.ticker,
      "name": security_map.get("SHORTNAME") or instrument.name,
      "type": instrument.type,
      "country": instrument.country,
      "market": instrument.market,
      "price": f"{float(last or 0):,.2f}",
      "change": change,
      "changeAmount": change_amount,
      "volume": volume_billions,
      "alert": instrument.alert,
      "favorite": instrument.favorite,
      "source": "MOEX Index",
      **build_instrument_identity(instrument),
    }


def fetch_binance(instrument: InstrumentConfig) -> Dict[str, Any]:
    url = f"https://api.binance.com/api/v3/ticker/24hr?symbol={instrument.source_symbol}"
    data = http_get_json(url)
    volume_billions = round(float(data.get("quoteVolume") or 0) / 1_000_000_000, 2)
    return {
      "ticker": instrument.ticker,
      "name": instrument.name,
      "type": instrument.type,
      "country": instrument.country,
      "market": instrument.market,
      "price": f"${float(data['lastPrice']):,.2f}",
      "change": round(float(data["priceChangePercent"]), 2),
      "changeAmount": round(float(data.get("priceChange") or 0), 2),
      "volume": volume_billions,
      "alert": instrument.alert,
      "favorite": instrument.favorite,
      "source": "Binance",
      **build_instrument_identity(instrument),
    }


def fetch_stooq(instrument: InstrumentConfig) -> Dict[str, Any]:
    yahoo_symbol = get_yahoo_symbol(instrument.source_symbol)
    if yahoo_symbol:
        try:
            return fetch_yahoo_quote(instrument, yahoo_symbol)
        except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError):
            pass

    url = f"https://stooq.com/q/l/?s={instrument.source_symbol}&i=d"
    raw = http_get_text(url).strip()
    parts = raw.split(",")
    if len(parts) < 8 or parts[1] == "N/D":
        daily_rows = parse_stooq_daily_rows(http_get_text(f"https://stooq.com/q/d/l/?s={instrument.source_symbol}&i=d"))
        if not daily_rows:
            raise ValueError(f"No data for {instrument.source_symbol}")
        latest = daily_rows[-1]
        previous_close = daily_rows[-2]["close"] if len(daily_rows) > 1 else latest["open"]
        symbol = instrument.source_symbol
        open_value = latest["open"]
        close_value = latest["close"]
        volume = latest["volume"]
    else:
        symbol, _, _, open_price, high_price, low_price, close_price, volume = parts[:8]
        open_value = float(open_price)
        close_value = float(close_price)
        daily_rows = parse_stooq_daily_rows(http_get_text(f"https://stooq.com/q/d/l/?s={instrument.source_symbol}&i=d"))
        previous_close = daily_rows[-2]["close"] if len(daily_rows) > 1 else open_value
    fallback_change = 0.0 if open_value == 0 else ((close_value - open_value) / open_value) * 100
    change, change_amount = compute_change_metrics(close_value, previous_close, fallback_change)

    if instrument.type in {"stock", "index"}:
        price = f"${close_value:,.2f}" if instrument.country == "US" else f"{close_value:,.2f}"
    else:
        price = f"${close_value:,.2f}"

    volume_value = round(float(volume or 0) / 1_000_000_000, 2) if volume else 0.0

    return {
      "ticker": instrument.ticker,
      "name": instrument.name,
      "type": instrument.type,
      "country": instrument.country,
      "market": instrument.market,
      "price": price,
      "change": change,
      "changeAmount": change_amount,
      "volume": volume_value,
      "alert": instrument.alert,
      "favorite": instrument.favorite,
      "source": f"Stooq ({symbol})",
      **build_instrument_identity(instrument),
    }


def fetch_instrument(instrument: InstrumentConfig) -> Dict[str, Any]:
    if instrument.source.startswith("moex"):
        if instrument.source == "moex_currency":
            return fetch_moex_currency(instrument)
        if instrument.source == "moex_index":
            return fetch_moex_index(instrument)
        return fetch_moex(instrument)
    if instrument.source == "binance":
        return fetch_binance(instrument)
    if instrument.source == "oilpriceapi":
        return fetch_oilpriceapi(instrument)
    if instrument.source == "oilprice_live_page":
        return fetch_oilprice_live_page(instrument)
    if instrument.source == "stooq":
        return fetch_stooq(instrument)
    raise ValueError(f"Unsupported source: {instrument.source}")


def fetch_oilpriceapi(instrument: InstrumentConfig) -> Dict[str, Any]:
    data = http_get_json("https://api.oilpriceapi.com/v1/demo/prices")
    prices = {item["code"]: item for item in data["data"]["prices"]}
    item = prices[instrument.source_symbol]
    return {
        "ticker": instrument.ticker,
        "name": instrument.name,
        "type": instrument.type,
        "country": instrument.country,
        "market": instrument.market,
        "price": f"${float(item['price']):,.2f}",
        "change": round(float(item.get("change_24h") or 0), 2),
        "changeAmount": None,
        "volume": 0.0,
        "alert": instrument.alert,
        "favorite": instrument.favorite,
        "source": "OilPriceAPI",
        **build_instrument_identity(instrument),
    }


def fetch_oilprice_live_page(instrument: InstrumentConfig) -> Dict[str, Any]:
    slug = instrument.source_symbol.strip("/")
    html = http_get_text(f"https://www.oilpriceapi.com/live/{slug}")
    price_match = re.search(r'content="[^"]*?\$([0-9]+(?:\.[0-9]+)?)/barrel', html, re.IGNORECASE)
    change_match = None

    if not price_match:
        text = extract_visible_text(html)
        anchor = text.lower().find(instrument.name.lower().replace(" crude oil", ""))
        segment = text[anchor:anchor + 2200] if anchor >= 0 else text[:2200]
        price_match = re.search(r"\$([0-9]+(?:\.[0-9]+)?)", segment)
        change_match = re.search(r"([+-]?[0-9]+(?:\.[0-9]+)?)%\s+since yesterday", segment, re.IGNORECASE)

    if not price_match:
        raise ValueError(f"No data for {instrument.source_symbol}")

    return {
        "ticker": instrument.ticker,
        "name": instrument.name,
        "type": instrument.type,
        "country": instrument.country,
        "market": instrument.market,
        "price": f"${float(price_match.group(1)):.2f}",
        "change": round(float(change_match.group(1)) if change_match else 0.0, 2),
        "changeAmount": None,
        "volume": 0.0,
        "alert": instrument.alert,
        "favorite": instrument.favorite,
        "source": "OilPriceAPI Live",
        **build_instrument_identity(instrument),
    }


def fetch_google_news(query: str) -> List[Dict[str, str]]:
    encoded_query = quote_plus(query)
    url = f"https://news.google.com/rss/search?q={encoded_query}&hl=ru&gl=RU&ceid=RU:ru"
    xml_text = http_get_text(url)
    root = ET.fromstring(xml_text)
    return [
        {
            "title": node.findtext("title", default=""),
            "link": node.findtext("link", default=""),
            "pubDate": node.findtext("pubDate", default=""),
        }
        for node in root.findall("./channel/item")[:5]
    ]


def fetch_history(instrument: InstrumentConfig, timeframe: str = DEFAULT_HISTORY_TIMEFRAME) -> List[Dict[str, Any]]:
    meta = DETAILS.get(instrument.ticker, {})

    if instrument.source.startswith("moex"):
        return fetch_moex_history(instrument, timeframe)

    if instrument.source == "binance":
        return fetch_binance_history(instrument, timeframe)

    if instrument.source == "oilpriceapi" and instrument.history_symbol:
        proxy = InstrumentConfig(
            instrument.ticker,
            instrument.name,
            instrument.type,
            instrument.country,
            instrument.market,
            "stooq",
            instrument.history_symbol,
            instrument.alert,
        )
        return fetch_history(proxy, timeframe)

    if instrument.source == "oilprice_live_page":
        if instrument.history_symbol:
            try:
                proxy = InstrumentConfig(
                    instrument.ticker,
                    instrument.name,
                    instrument.type,
                    instrument.country,
                    instrument.market,
                    "stooq",
                    instrument.history_symbol,
                    instrument.alert,
                )
                history = fetch_history(proxy, timeframe)
                if history:
                    return history
            except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError):
                pass

        history_proxy = meta.get("history_proxy", [])
        if history_proxy:
            return fetch_proxy_history_from_peers(instrument, history_proxy, timeframe)

    if instrument.source == "stooq":
        return fetch_stooq_history(instrument, timeframe)

    return []


def load_instrument_detail(ticker: str) -> Dict[str, Any]:
    now = time.time()
    cached = DETAIL_CACHE.get(ticker)
    if cached and now < cached["expires_at"]:
        return cached["payload"]

    instrument = resolve_instrument(ticker)
    quote_map = get_cached_quote_map()
    quote = quote_map.get(ticker)
    if not quote:
        try:
            quote = fetch_instrument(instrument)
        except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError):
            quote = format_search_item(instrument)

    meta = DETAILS.get(ticker, {})
    peer_quotes: List[Dict[str, Any]] = []
    peer_tickers = meta.get("peers", [])[:4]
    for peer in peer_tickers:
        try:
            peer_instrument = resolve_instrument(peer)
        except KeyError:
            continue
        peer_quotes.append(quote_map.get(peer) or format_search_item(peer_instrument))

    payload = {
        "quote": quote,
        "indices": meta.get("indices", []),
        "peers": peer_quotes,
    }
    DETAIL_CACHE[ticker] = {"payload": payload, "expires_at": now + DETAIL_QUOTE_CACHE_TTL}
    return payload


def get_history_cache_ttl(timeframe: str) -> int:
    if timeframe in {"1m", "5m", "10m", "30m", "1h", "4h"}:
        return 20
    if timeframe == "1d":
        return 30
    return 300


def load_instrument_extra(ticker: str, timeframe: str = DEFAULT_HISTORY_TIMEFRAME) -> Dict[str, Any]:
    timeframe = normalize_timeframe(timeframe)
    now = time.time()
    cache_key = f"{ticker}:{timeframe}"
    cached = DETAIL_EXTRA_CACHE.get(cache_key)
    if cached and now < cached["expires_at"]:
        return cached["payload"]

    with ThreadPoolExecutor(max_workers=2) as executor:
        history_future = executor.submit(load_instrument_history, ticker, timeframe)
        news_future = executor.submit(load_instrument_news, ticker)
        payload = {
            **history_future.result(),
            **news_future.result(),
        }
    DETAIL_EXTRA_CACHE[cache_key] = {"payload": payload, "expires_at": now + get_history_cache_ttl(timeframe)}
    return payload


def load_instrument_history(ticker: str, timeframe: str = DEFAULT_HISTORY_TIMEFRAME) -> Dict[str, Any]:
    timeframe = normalize_timeframe(timeframe)
    now = time.time()
    config = get_timeframe_config(timeframe)
    cache_key = f"{ticker}:{timeframe}"
    cached = DETAIL_HISTORY_CACHE.get(cache_key)
    if cached and now < cached["expires_at"]:
        return cached["payload"]

    instrument = resolve_instrument(ticker)
    payload = {"history": [], "timeframe": timeframe, "label": config.get("label", timeframe)}
    try:
        payload["history"] = fetch_history(instrument, timeframe)
    except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError):
        payload["history"] = []

    DETAIL_HISTORY_CACHE[cache_key] = {"payload": payload, "expires_at": now + get_history_cache_ttl(timeframe)}
    return payload


def load_instrument_news(ticker: str) -> Dict[str, Any]:
    now = time.time()
    cached = DETAIL_NEWS_CACHE.get(ticker)
    if cached and now < cached["expires_at"]:
        return cached["payload"]

    instrument = resolve_instrument(ticker)
    meta = DETAILS.get(ticker, {})
    payload = {"news": []}
    try:
        payload["news"] = fetch_google_news(meta.get("news_query", instrument.name))
    except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError, ET.ParseError, UnicodeEncodeError):
        payload["news"] = []

    DETAIL_NEWS_CACHE[ticker] = {"payload": payload, "expires_at": now + 300}
    return payload


def prettify_moex_search_name(shortname: str, full_name: str) -> str:
    cleaned_full = (full_name or "").strip()
    if cleaned_full:
        cleaned_full = re.sub(r"^(?:мкпао|пао|оао|ао)\s+", "", cleaned_full, flags=re.IGNORECASE)
        cleaned_full = cleaned_full.replace('"', "")
        cleaned_full = re.sub(r"\s+", " ", cleaned_full).strip(" ,")
        if cleaned_full:
            return cleaned_full
    return (shortname or "").strip()


def build_moex_search_instrument(secid: str, shortname: str, full_name: str, group: str, board: str) -> InstrumentConfig | None:
    group = group or ""
    board = board or ""
    display_name = prettify_moex_search_name(shortname, full_name) or secid

    if group == "stock_bonds":
        return InstrumentConfig(secid, display_name, "bond", "RU", "MOEX", "moex_bonds", secid, "Облигация", False, board or "TQCB")
    if group == "currency_selt":
        return InstrumentConfig(secid, display_name, "currency", "Global", "MOEX FX", "moex_currency", secid, "Валюта", False, board or "CETS")
    if group == "stock_index":
        return InstrumentConfig(secid, display_name, "index", "RU", "MOEX Index", "moex_index", secid, "Индекс", False, board or "SNDX")
    if group in {"stock_etf", "stock_ppif"}:
        return InstrumentConfig(secid, display_name, "fund", "RU", "MOEX", "moex_shares", secid, "Фонд", False, board or "TQTF")
    if group.startswith("stock_"):
        return InstrumentConfig(secid, display_name, "stock", "RU", "MOEX", "moex_shares", secid, "Акция", False, board or "TQBR")
    return None


def search_moex(query: str) -> List[InstrumentConfig]:
    all_rows: List[list] = []
    start = 0
    while True:
        url = (
            "https://iss.moex.com/iss/securities.json"
            f"?q={quote_plus(query)}&iss.meta=off&securities.columns=secid,shortname,name,group,primary_boardid,is_traded"
            f"&start={start}"
        )
        data = http_get_json(url)
        page_rows = data.get("securities", {}).get("data", [])
        if not page_rows:
            break
        all_rows.extend(page_rows)
        if len(page_rows) < 100:
            break
        start += len(page_rows)

    results: List[InstrumentConfig] = []
    seen: set[str] = set()
    for row in all_rows:
        secid, shortname, full_name, group, primary_boardid, is_traded = row[:6]
        if not is_traded:
            continue
        if group == "stock_index" and primary_boardid in {"INAV", "INPF"}:
            continue
        instrument = build_moex_search_instrument(secid, shortname, full_name, group, primary_boardid)
        if not instrument or instrument.ticker in seen:
            continue
        seen.add(instrument.ticker)
        results.append(instrument)
    results.sort(key=lambda instrument: (-get_search_rank_for_instrument(query, instrument), instrument.name))
    return results[:50]


def get_binance_symbols() -> List[Dict[str, str]]:
    now = time.time()
    if BINANCE_SYMBOLS_CACHE["items"] is not None and now < BINANCE_SYMBOLS_CACHE["expires_at"]:
        return BINANCE_SYMBOLS_CACHE["items"]

    data = http_get_json("https://api.binance.com/api/v3/exchangeInfo")
    items = [
        {
            "symbol": row["symbol"],
            "baseAsset": row["baseAsset"],
            "quoteAsset": row["quoteAsset"],
        }
        for row in data.get("symbols", [])
        if row.get("status") == "TRADING" and row.get("isSpotTradingAllowed") and row.get("quoteAsset") == "USDT"
    ]
    BINANCE_SYMBOLS_CACHE["items"] = items
    BINANCE_SYMBOLS_CACHE["expires_at"] = now + 3600
    return items


def search_binance(query: str) -> List[InstrumentConfig]:
    query_lower = query.lower()
    results: List[InstrumentConfig] = []
    for row in get_binance_symbols():
        base_asset = row["baseAsset"]
        symbol = row["symbol"]
        if query_lower not in base_asset.lower() and query_lower not in symbol.lower():
            continue
        display_ticker = f"{base_asset}USD"
        results.append(
            InstrumentConfig(display_ticker, base_asset, "crypto", "Global", "Binance", "binance", symbol, "Крипта")
        )
        if len(results) >= 10:
            break
    return results


def get_oilprice_catalog() -> List[InstrumentConfig]:
    now = time.time()
    if OILPRICE_SEARCH_CACHE["items"] is not None and now < OILPRICE_SEARCH_CACHE["expires_at"]:
        return OILPRICE_SEARCH_CACHE["items"]

    data = http_get_json("https://api.oilpriceapi.com/v1/demo/prices")
    items: List[InstrumentConfig] = []
    for row in data.get("data", {}).get("prices", []):
        code = row.get("code") or ""
        name = row.get("name") or code
        instrument_type = "currency" if "/" in name else "commodity"
        market = "FX" if instrument_type == "currency" else "OTC"
        items.append(
            InstrumentConfig(code, name, instrument_type, "Global", market, "oilpriceapi", code, infer_alert_label(instrument_type, market))
        )

    OILPRICE_SEARCH_CACHE["items"] = items
    OILPRICE_SEARCH_CACHE["expires_at"] = now + 900
    return items


def search_oilprice(query: str) -> List[InstrumentConfig]:
    results = [
        item
        for item in get_oilprice_catalog()
        if matches_query_tokens(query, [item.ticker, item.name])
    ]
    return results[:10]


def should_search_moex(query: str) -> bool:
    normalized = query.strip().lower()
    if not normalized:
        return False
    return re.search(
        r"\b(btc|bitcoin|eth|ethereum|sol|solana|bnb|xrp|ton|doge|ada|trx|avax|dot|ltc|link|uni)\b",
        normalized,
        re.IGNORECASE,
    ) is None


def should_search_binance(query: str) -> bool:
    normalized = query.strip().lower()
    if not normalized:
        return False
    if re.search(r"[а-яё]", normalized, re.IGNORECASE):
        return False
    return re.search(r"[a-z]", normalized, re.IGNORECASE) is not None


def should_search_oilprice(query: str) -> bool:
    normalized = query.strip().lower()
    if not normalized:
        return False

    commodity_hint = re.search(
        r"brent|wti|urals|oil|gold|silver|copper|platinum|palladium|gas|xau|xag|ng|gc|cl|si|hg|pl|pa|"
        r"нефт|золот|сереб|мед|паллад|платин|газ",
        normalized,
        re.IGNORECASE,
    )
    if commodity_hint:
        return True

    if re.search(r"[а-яё]", normalized, re.IGNORECASE):
        return False
    return False


def run_discovery_searches(query: str) -> tuple[List[InstrumentConfig], List[str]]:
    search_plan: List[tuple[str, Any]] = []
    if should_search_moex(query):
        search_plan.append(("MOEX", search_moex))
    if should_search_binance(query):
        search_plan.append(("Binance", search_binance))
    if should_search_oilprice(query):
        search_plan.append(("Commodity feed", search_oilprice))

    if not search_plan:
        return [], []

    results_by_source: Dict[str, List[InstrumentConfig]] = {}
    with ThreadPoolExecutor(max_workers=len(search_plan)) as executor:
        futures = {executor.submit(search_fn, query): source_name for source_name, search_fn in search_plan}
        for future in as_completed(futures):
            source_name = futures[future]
            try:
                results_by_source[source_name] = future.result()
            except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError):
                results_by_source[source_name] = []

    discovered: List[InstrumentConfig] = []
    sources: List[str] = []
    for source_name, _ in search_plan:
        matches = results_by_source.get(source_name, [])
        discovered.extend(matches)
        if matches:
            sources.append(source_name)

    return discovered, sources


def is_broad_search_query(query: str) -> bool:
    normalized = query.strip().lower()
    if not normalized:
        return False
    return re.search(
        r"офз|облигац|bond|bonds|акци|stock|stocks|etf|fund|индек|index|indices|крипт|crypto|"
        r"сырь|commodity|commodities|нефт|oil|металл|metals",
        normalized,
        re.IGNORECASE,
    ) is not None


def instrument_matches_exact_query(query: str, instrument: InstrumentConfig) -> bool:
    normalized = query.strip().lower()
    if not normalized:
        return False

    candidates = [instrument.ticker, instrument.name, *DETAILS.get(instrument.ticker, {}).get("aliases", [])]
    return any(normalized == str(candidate).strip().lower() for candidate in candidates if candidate)


def should_expand_search_beyond_local(query: str, local_matches: List[InstrumentConfig]) -> bool:
    if not local_matches:
        return True
    if is_broad_search_query(query):
        return True
    return not any(instrument_matches_exact_query(query, instrument) for instrument in local_matches)


def search_instruments(query: str) -> Dict[str, Any]:
    normalized = query.strip()
    if len(normalized) < 2:
        return {"items": [], "sources": []}

    cache_key = normalized.lower()
    now = time.time()
    cached = SEARCH_CACHE.get(cache_key)
    if cached and now < cached["expires_at"]:
        return cached["payload"]

    local_matches = [
        instrument
        for instrument in INSTRUMENTS
        if matches_query_tokens(
            normalized,
            [
                instrument.ticker,
                instrument.name,
                " ".join(DETAILS.get(instrument.ticker, {}).get("aliases", [])),
            ],
        )
    ]
    local_matches.sort(key=lambda instrument: (-get_search_rank_for_instrument(normalized, instrument), instrument.name))

    discovered: List[InstrumentConfig] = []
    sources: List[str] = []
    if len(local_matches) < 30 and should_expand_search_beyond_local(normalized, local_matches):
        discovered, sources = run_discovery_searches(normalized)

    ranked_candidates = [*local_matches, *discovered]
    ranked_candidates.sort(key=lambda instrument: (-get_search_rank_for_instrument(normalized, instrument), instrument.name))

    deduped: List[InstrumentConfig] = []
    seen: set[str] = set()
    for instrument in ranked_candidates:
        if instrument.ticker in seen:
            continue
        seen.add(instrument.ticker)
        deduped.append(instrument)
        DISCOVERED_INSTRUMENTS[instrument.ticker] = instrument
        if len(deduped) >= 30:
            break

    quote_map = get_cached_quote_map()
    items = [
        format_search_item(instrument, quote_map.get(instrument.ticker))
        for instrument in deduped
    ]

    item_scores = {instrument.ticker: get_search_rank_for_instrument(normalized, instrument) for instrument in deduped}
    items.sort(
        key=lambda item: (
            -item_scores.get(item.get("ticker", ""), 0),
            item.get("name", ""),
        )
    )

    payload = {
        "items": items,
        "sources": sources,
    }
    SEARCH_CACHE[cache_key] = {"payload": payload, "expires_at": now + 60}
    return payload


def load_quotes() -> Dict[str, Any]:
    now = time.time()
    if QUOTES_CACHE["payload"] is not None and now < QUOTES_CACHE["expires_at"]:
        return QUOTES_CACHE["payload"]

    items: List[Dict[str, Any]] = []
    errors: List[str] = []

    with ThreadPoolExecutor(max_workers=8) as executor:
        futures = {executor.submit(fetch_instrument, instrument): instrument for instrument in INSTRUMENTS}
        for future in as_completed(futures):
            instrument = futures[future]
            try:
                items.append(future.result())
            except (URLError, ValueError, KeyError, IndexError, json.JSONDecodeError) as exc:
                errors.append(f"{instrument.ticker}: {exc}")

    items.sort(key=lambda item: ORDER_MAP.get(item["ticker"], 9999))

    payload = {
      "items": items,
      "errors": errors,
      "meta": {
        "count": len(items),
        "favorites": sum(1 for item in items if item.get("favorite")),
        "alerts": sum(1 for item in items if item.get("alert") and item.get("alert") != "Без алерта"),
        "sources": ["MOEX ISS", "Binance", "Stooq", "OilPriceAPI"],
        "updatedAt": datetime.utcnow().isoformat() + "Z",
      },
    }
    QUOTES_CACHE["payload"] = payload
    QUOTES_CACHE["expires_at"] = now + 15
    return payload


class AppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self) -> None:
        # Disable browser caching for the local prototype so UI changes are visible on reload.
        if not self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
            self.send_header("Pragma", "no-cache")
            self.send_header("Expires", "0")
        super().end_headers()

    def send_json(self, status: int, payload: Dict[str, Any]) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def send_image(self, content_type: str, data: bytes, max_age: int = 3600) -> None:
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Cache-Control", f"public, max-age={max_age}")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def serve_logo(self, ticker: str) -> None:
        if not ticker:
            self.send_error(400, "Missing ticker")
            return
        now = time.time()
        cached = LOGO_PROXY_CACHE.get(ticker)
        if cached and now < cached.get("expires_at", 0):
            self.send_image(cached["content_type"], cached["data"])
            return

        brand = get_tinkoff_brand(ticker)
        logo_name = brand.get("logoName", "")
        if logo_name:
            image_data = fetch_tinkoff_logo(logo_name)
            if image_data:
                LOGO_PROXY_CACHE[ticker] = {
                    "data": image_data,
                    "content_type": "image/png",
                    "expires_at": now + 86400,
                }
                self.send_image("image/png", image_data, 86400)
                return

        instrument = INSTRUMENT_INDEX.get(ticker) or DISCOVERED_INSTRUMENTS.get(ticker)
        name = instrument.name if instrument else ticker
        color = brand.get("color", "") or "#5b8cff"
        color_2 = brand.get("color_2", "") or lighten_hex_color(color)
        text_color = "#ffffff" if is_dark_color(color) else "#1a1a2e"
        svg_bytes = build_logo_svg_bytes(
            extract_logo_initials(name, ticker), color, color_2, text_color
        )
        LOGO_PROXY_CACHE[ticker] = {
            "data": svg_bytes,
            "content_type": "image/svg+xml",
            "expires_at": now + 3600,
        }
        self.send_image("image/svg+xml", svg_bytes, 3600)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)

        if parsed.path == "/api/quotes":
            self.send_json(200, load_quotes())
            return

        if parsed.path == "/api/instrument":
            ticker = parse_qs(parsed.query).get("ticker", [""])[0]
            if ticker not in INSTRUMENT_INDEX and ticker not in DISCOVERED_INSTRUMENTS:
                self.send_error(404, "Unknown ticker")
                return
            self.send_json(200, load_instrument_detail(ticker))
            return

        if parsed.path == "/api/instrument-extra":
            ticker = parse_qs(parsed.query).get("ticker", [""])[0]
            timeframe = parse_qs(parsed.query).get("timeframe", [DEFAULT_HISTORY_TIMEFRAME])[0]
            if ticker not in INSTRUMENT_INDEX and ticker not in DISCOVERED_INSTRUMENTS:
                self.send_error(404, "Unknown ticker")
                return
            self.send_json(200, load_instrument_extra(ticker, timeframe))
            return

        if parsed.path == "/api/instrument-history":
            ticker = parse_qs(parsed.query).get("ticker", [""])[0]
            timeframe = parse_qs(parsed.query).get("timeframe", [DEFAULT_HISTORY_TIMEFRAME])[0]
            if ticker not in INSTRUMENT_INDEX and ticker not in DISCOVERED_INSTRUMENTS:
                self.send_error(404, "Unknown ticker")
                return
            self.send_json(200, load_instrument_history(ticker, timeframe))
            return

        if parsed.path == "/api/instrument-news":
            ticker = parse_qs(parsed.query).get("ticker", [""])[0]
            if ticker not in INSTRUMENT_INDEX and ticker not in DISCOVERED_INSTRUMENTS:
                self.send_error(404, "Unknown ticker")
                return
            self.send_json(200, load_instrument_news(ticker))
            return

        if parsed.path == "/api/search":
            query = parse_qs(parsed.query).get("q", [""])[0]
            self.send_json(200, search_instruments(query))
            return

        if parsed.path == "/api/logo":
            ticker = parse_qs(parsed.query).get("ticker", [""])[0]
            self.serve_logo(ticker)
            return

        if parsed.path == "/":
            self.path = "/prototype/index.html"

        super().do_GET()

    def log_message(self, format: str, *args: Any) -> None:
        return


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), AppHandler)
    print(f"Serving on http://{HOST}:{PORT}")
    server.serve_forever()


if __name__ == "__main__":
    main()
