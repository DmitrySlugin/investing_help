const summary = [
  { label: "Стоимость портфеля", value: "4 842 130 ₽", footnote: "+126 440 ₽ за месяц", tone: "positive" },
  { label: "Полная доходность", value: "+18.6%", footnote: "С учетом дивидендов, купонов и комиссий", tone: "positive" },
  { label: "Будущие выплаты", value: "52 360 ₽", footnote: "На горизонте ближайших 12 месяцев", tone: "positive" },
  { label: "События этой недели", value: "7", footnote: "Отчеты, отсечки, купоны и размещения", tone: "neutral" },
];

const positions = [
  { name: "Сбербанк", caption: "SBER • Акции • MOEX", share: "22.4%", avgPrice: "287.14 ₽", value: "1 084 600 ₽", pnl: "+14.8%" },
  { name: "ЛУКОЙЛ", caption: "LKOH • Акции • MOEX", share: "18.1%", avgPrice: "6 742 ₽", value: "876 200 ₽", pnl: "+21.2%" },
  { name: "ОФЗ 26238", caption: "SU26238RMFS4 • Облигации", share: "16.3%", avgPrice: "602.7 ₽", value: "788 540 ₽", pnl: "+8.4%" },
  { name: "Роснефть", caption: "ROSN • Акции • MOEX", share: "11.8%", avgPrice: "517.2 ₽", value: "571 900 ₽", pnl: "-2.1%" },
  { name: "Фонд ликвидности", caption: "LQDT • ETF", share: "9.4%", avgPrice: "1 382 ₽", value: "455 100 ₽", pnl: "+4.0%" },
];

const payments = [
  { title: "Купон по ОФЗ 26238", meta: "28 марта 2026 • 18 420 ₽", tag: "Купон" },
  { title: "Дивиденды ЛУКОЙЛ", meta: "4 апреля 2026 • 12 800 ₽", tag: "Дивиденды" },
  { title: "Купон по RU000A108MZ6", meta: "10 апреля 2026 • 9 140 ₽", tag: "Купон" },
];

const events = [
  { title: "Сбербанк: отчет за квартал", meta: "26 марта 2026 • МСФО", tag: "Отчет" },
  { title: "ЛУКОЙЛ: дивидендная отсечка", meta: "29 марта 2026 • 498 ₽ на акцию", tag: "Отсечка" },
  { title: "Норникель: день инвестора", meta: "31 марта 2026 • Корпоративное событие", tag: "Событие" },
];

const issues = [
  { title: "ЕвроТранс БО-001Р-07", meta: "Сбор заявок: 25 марта 2026 • ориентир 18.9%", tag: "Размещение" },
  { title: "АФК Система 001P-33", meta: "Начало торгов: 27 марта 2026 • 3 года", tag: "Выпуск" },
  { title: "Регион-Инвест 02", meta: "Книга: 1 апреля 2026 • оферта 1.5 года", tag: "Книга" },
];

const watchlist = [
  { name: "SBER", meta: "Отчет через 2 дня", move: "+1.8%" },
  { name: "GAZP", meta: "Риск отсечки", move: "-0.6%" },
  { name: "RGBI", meta: "Слежение за ставкой", move: "+0.9%" },
];

const alerts = [
  { title: "Push в приложении", meta: "Напоминание за 1 день до купона и за 30 минут до отчета", tag: "App" },
  { title: "Telegram bot", meta: "Единая лента для отчетов, размещений и целевых цен", tag: "Bot" },
  { title: "Bond radar", meta: "Уведомление при новых первичных размещениях", tag: "IPO Debt" },
];

const fallbackInstruments = [
  { ticker: "SBER", name: "Сбербанк", type: "stock", country: "RU", market: "MOEX", price: "326.41 ₽", change: 1.82, volume: 18.2, alert: "Цена > 330 ₽", favorite: true },
  { ticker: "LKOH", name: "ЛУКОЙЛ", type: "stock", country: "RU", market: "MOEX", price: "7 336 ₽", change: 0.74, volume: 9.1, alert: "Дивиденды", favorite: true },
  { ticker: "GAZP", name: "Газпром", type: "stock", country: "RU", market: "MOEX", price: "174.88 ₽", change: -0.63, volume: 12.7, alert: "Отчет", favorite: false },
  { ticker: "AAPL", name: "Apple", type: "stock", country: "US", market: "NASDAQ", price: "$219.48", change: 1.26, volume: 22.4, alert: "Без алерта", favorite: true },
  { ticker: "NVDA", name: "NVIDIA", type: "stock", country: "US", market: "NASDAQ", price: "$948.16", change: 3.94, volume: 31.5, alert: "Лидер роста", favorite: true },
  { ticker: "SPX", name: "S&P 500", type: "index", country: "US", market: "INDEX", price: "5 282.8", change: 0.64, volume: 0, alert: "Рынок США", favorite: false },
  { ticker: "IMOEX", name: "Индекс МосБиржи", type: "index", country: "RU", market: "INDEX", price: "3 384.1", change: -0.41, volume: 0, alert: "Рынок РФ", favorite: false },
  { ticker: "BTCUSD", name: "Bitcoin", type: "crypto", country: "Global", market: "Crypto", price: "$87 420", change: 2.82, volume: 38.2, alert: "Цена > 90k", favorite: true },
  { ticker: "ETHUSD", name: "Ethereum", type: "crypto", country: "Global", market: "Crypto", price: "$4 640", change: -1.14, volume: 20.8, alert: "Без алерта", favorite: false },
  { ticker: "SOLUSD", name: "Solana", type: "crypto", country: "Global", market: "Crypto", price: "$196.40", change: 5.12, volume: 12.4, alert: "Альткоины", favorite: false },
  { ticker: "XAUUSD", name: "Gold Spot", type: "commodity", country: "Global", market: "COMEX", price: "$2 188", change: 0.58, volume: 16.9, alert: "Safe haven", favorite: true },
  { ticker: "BRENT", name: "Brent Oil", type: "commodity", country: "Global", market: "ICE", price: "$84.21", change: -1.72, volume: 27.1, alert: "Нефть", favorite: false },
  { ticker: "WTI", name: "WTI Crude Oil", type: "commodity", country: "Global", market: "NYMEX", price: "$80.94", change: -1.04, volume: 18.6, alert: "Нефть", favorite: false },
  { ticker: "URALS", name: "Urals Crude Oil", type: "commodity", country: "Global", market: "OTC", price: "$68.20", change: -0.66, volume: 0, alert: "Urals", favorite: false, aliases: ["urals", "уралс", "нефть urals", "нефть марки urals", "urals crude", "urals oil"] },
  { ticker: "SI.F", name: "Silver Futures", type: "commodity", country: "Global", market: "COMEX", price: "$30.61", change: 1.12, volume: 4.2, alert: "Серебро", favorite: false },
  { ticker: "HG.F", name: "Copper Futures", type: "commodity", country: "Global", market: "COMEX", price: "$4.08", change: 0.84, volume: 3.1, alert: "Медь", favorite: false },
  { ticker: "PL.F", name: "Platinum Futures", type: "commodity", country: "Global", market: "NYMEX", price: "$934.70", change: -0.28, volume: 1.2, alert: "Платина", favorite: false },
  { ticker: "PA.F", name: "Palladium Futures", type: "commodity", country: "Global", market: "NYMEX", price: "$1 018.00", change: 0.32, volume: 0.7, alert: "Палладий", favorite: false },
  { ticker: "GC.F", name: "Gold Futures", type: "commodity", country: "Global", market: "COMEX", price: "$2 196.80", change: 0.64, volume: 5.3, alert: "Золото", favorite: false },
  { ticker: "LQDT", name: "Фонд ликвидности", type: "fund", country: "RU", market: "MOEX", price: "1 406.9 ₽", change: 0.08, volume: 3.7, alert: "Без алерта", favorite: false },
  { ticker: "SU26238RMFS4", name: "ОФЗ 26238", type: "bond", country: "RU", market: "MOEX", price: "613.2 ₽", change: 0.41, volume: 6.8, alert: "Купон", favorite: true, yield: 15.2, couponDate: "2026-03-28", maturityDate: "2041-05-15" },
  { ticker: "SU26212RMFS9", name: "ОФЗ 26212", type: "bond", country: "RU", market: "MOEX", price: "812.7 ₽", change: 0.28, volume: 5.4, alert: "Доходность", favorite: false, yield: 14.9, couponDate: "2026-04-16", maturityDate: "2028-01-19" },
  { ticker: "RU000A108MZ6", name: "ЕвроТранс 001P-07", type: "bond", country: "RU", market: "MOEX", price: "998.4 ₽", change: 0.26, volume: 8.9, alert: "Размещение", favorite: false, yield: 18.9, couponDate: "2026-04-10", maturityDate: "2029-03-14" },
  { ticker: "US91282CGV72", name: "US Treasury 10Y", type: "bond", country: "US", market: "OTC", price: "$96.3", change: -0.18, volume: 14.4, alert: "Ставка", favorite: false, yield: 4.4, couponDate: "2026-05-15", maturityDate: "2034-02-15" },
  { ticker: "RGBI", name: "Индекс гос. облигаций", type: "index", country: "RU", market: "INDEX", price: "131.22", change: 0.95, volume: 0, alert: "Ставка/рынок", favorite: true },
];

const FAVORITES_KEY = "market-favorites-v1";

let marketInstruments = [...fallbackInstruments];
let marketDataMode = "demo";
let marketSourceSummary = "Demo data";
let marketErrors = [];
let marketLastUpdated = null;
let refreshTimer = null;
let selectedTicker = null;
let detailPayload = null;
let detailChartMode = "line";
let detailChartExpanded = false;
let detailChartTimeframe = "1d";
let detailRequestToken = 0;
let detailHistoryLoading = false;
let detailNewsLoading = false;
let detailHoverIndex = null;
let searchResults = [];
let searchLoading = false;
let searchSourceSummary = "";
let searchDebounceTimer = null;
let searchRequestToken = 0;
let searchAbortController = null;
const SEARCH_MIN_QUERY = 2;
const SEARCH_REMOTE_DEBOUNCE_MS = 320;
const AUTO_REFRESH_INTERVAL_MS = 20000;
const DETAIL_PREFETCH_TTL_MS = 2 * 60 * 1000;
const detailPrefetchCache = new Map();
const CHART_TIMEFRAME_OPTIONS = [
  { id: "1m", label: "1 минута" },
  { id: "5m", label: "5 минут" },
  { id: "10m", label: "10 минут" },
  { id: "30m", label: "30 минут" },
  { id: "1h", label: "1 час" },
  { id: "4h", label: "4 часа" },
  { id: "1d", label: "1 день" },
  { id: "1w", label: "Неделя" },
  { id: "1mo", label: "Месяц" },
  { id: "3mo", label: "3 месяца" },
  { id: "6mo", label: "Полгода" },
  { id: "1y", label: "Год" },
];

const marketAlerts = [
  { title: "SBER выше 330 ₽", meta: "Push + Telegram • рабочие часы MOEX", tag: "Price" },
  { title: "LKOH: дивидендная отсечка", meta: "За 3 дня и в день события", tag: "Dividend" },
  { title: "Новые размещения облигаций", meta: "Только выпуски с купоном от 17%", tag: "Bond" },
];

const portfolios = [
  {
    id: "core",
    name: "Базовый капитал",
    strategy: "Дивидендный core-портфель",
    value: 2842130,
    pnl: 356240,
    pnlPercent: 14.3,
    expectedIncome: 31800,
    cash: 172400,
    benchmark: "IMOEX +2.7 п.п.",
    accounts: "Т-Банк ИИС • Сбер Инвестор",
  },
  {
    id: "income",
    name: "Купонный поток",
    strategy: "Корпоративные и ОФЗ с календарем выплат",
    value: 1356900,
    pnl: 102840,
    pnlPercent: 8.2,
    expectedIncome: 35660,
    cash: 98400,
    benchmark: "RGBI +4.1 п.п.",
    accounts: "БКС • отдельный счет",
  },
  {
    id: "global",
    name: "Global Growth",
    strategy: "USD growth + страховка сырьем",
    value: 643100,
    pnl: 79420,
    pnlPercent: 13.1,
    expectedIncome: 4900,
    cash: 68400,
    benchmark: "S&P 500 -0.8 п.п.",
    accounts: "Interactive Brokers",
  },
];

const portfolioHoldings = {
  core: [
    { ticker: "SBER", name: "Сбербанк", caption: "Акции • Финансы", share: 22.4, target: 20, value: 1084600, avgPrice: 287.14, currentPrice: 326.41, pnlPercent: 14.8, expectedIncome: 9800 },
    { ticker: "LKOH", name: "ЛУКОЙЛ", caption: "Акции • Нефтегаз", share: 18.1, target: 18, value: 876200, avgPrice: 6742, currentPrice: 7336, pnlPercent: 21.2, expectedIncome: 12800 },
    { ticker: "SU26238RMFS4", name: "ОФЗ 26238", caption: "Облигации • Дюрация 11+ лет", share: 16.3, target: 15, value: 788540, avgPrice: 602.7, currentPrice: 613.2, pnlPercent: 8.4, expectedIncome: 18420 },
    { ticker: "LQDT", name: "Фонд ликвидности", caption: "Фонды • Кэш-буфер", share: 9.4, target: 10, value: 455100, avgPrice: 1382, currentPrice: 1406.9, pnlPercent: 4.0, expectedIncome: 0 },
    { ticker: "PHOR", name: "ФосАгро", caption: "Акции • Удобрения", share: 7.8, target: 8, value: 377690, avgPrice: 6120, currentPrice: 6484, pnlPercent: 5.9, expectedIncome: 3200 },
  ],
  income: [
    { ticker: "RU000A108MZ6", name: "ЕвроТранс 001P-07", caption: "Корпоративная облигация • YTM 18.9%", share: 28.6, target: 25, value: 388470, avgPrice: 990.1, currentPrice: 998.4, pnlPercent: 3.7, expectedIncome: 9140 },
    { ticker: "SU26212RMFS9", name: "ОФЗ 26212", caption: "ОФЗ • погашение 2028", share: 22.4, target: 20, value: 303870, avgPrice: 798.6, currentPrice: 812.7, pnlPercent: 6.8, expectedIncome: 12140 },
    { ticker: "RU000A105QX1", name: "ГТЛК 1Р-10", caption: "Корпоративная облигация • плавающий купон", share: 17.2, target: 18, value: 233390, avgPrice: 975.3, currentPrice: 987.4, pnlPercent: 4.1, expectedIncome: 6880 },
    { ticker: "RU000A107UU5", name: "АФК Система 1Р-33", caption: "Корпоративная облигация • 3 года", share: 14.1, target: 17, value: 191320, avgPrice: 984.1, currentPrice: 992.8, pnlPercent: 3.2, expectedIncome: 6240 },
    { ticker: "LQDT", name: "Фонд ликвидности", caption: "Буфер ликвидности", share: 10.5, target: 12, value: 142380, avgPrice: 1398.4, currentPrice: 1406.9, pnlPercent: 1.4, expectedIncome: 0 },
  ],
  global: [
    { ticker: "NVDA", name: "NVIDIA", caption: "Акции • Полупроводники", share: 32.1, target: 30, value: 206430, avgPrice: 882.4, currentPrice: 948.16, pnlPercent: 7.5, expectedIncome: 0 },
    { ticker: "AAPL", name: "Apple", caption: "Акции • Big Tech", share: 26.8, target: 25, value: 172350, avgPrice: 208.6, currentPrice: 219.48, pnlPercent: 5.2, expectedIncome: 900 },
    { ticker: "BTCUSD", name: "Bitcoin", caption: "Крипта • growth sleeve", share: 18.4, target: 20, value: 118330, avgPrice: 80210, currentPrice: 87420, pnlPercent: 9.0, expectedIncome: 0 },
    { ticker: "XAUUSD", name: "Gold Spot", caption: "Сырье • hedge", share: 11.6, target: 12, value: 74600, avgPrice: 2128, currentPrice: 2188, pnlPercent: 2.8, expectedIncome: 0 },
    { ticker: "LQDT", name: "Кэш-буфер", caption: "Фонд ликвидности", share: 10.6, target: 13, value: 68400, avgPrice: 1397.1, currentPrice: 1406.9, pnlPercent: 0.7, expectedIncome: 0 },
  ],
};

const transactions = [
  { date: "2026-03-25", portfolioId: "core", ticker: "SBER", name: "Сбербанк", type: "buy", quantity: 120, price: 324.8, grossAmount: -38976, fee: -37, source: "Ручной ввод", status: "Исполнено" },
  { date: "2026-03-24", portfolioId: "income", ticker: "RU000A108MZ6", name: "ЕвроТранс 001P-07", type: "buy", quantity: 80, price: 997.9, grossAmount: -79832, fee: -56, source: "CSV брокера", status: "Исполнено" },
  { date: "2026-03-20", portfolioId: "global", ticker: "NVDA", name: "NVIDIA", type: "buy", quantity: 4, price: 931.2, grossAmount: -3724.8, fee: -1.2, source: "Ручной ввод", status: "Исполнено" },
  { date: "2026-03-18", portfolioId: "core", ticker: "LKOH", name: "ЛУКОЙЛ", type: "dividend", quantity: 26, price: null, grossAmount: 12800, fee: 0, source: "Импорт отчета", status: "Зачислено" },
  { date: "2026-03-15", portfolioId: "income", ticker: "SU26238RMFS4", name: "ОФЗ 26238", type: "coupon", quantity: 310, price: null, grossAmount: 18420, fee: 0, source: "Импорт отчета", status: "Зачислено" },
  { date: "2026-03-11", portfolioId: "income", ticker: "RU000A107UU5", name: "АФК Система 1Р-33", type: "buy", quantity: 65, price: 991.1, grossAmount: -64421.5, fee: -48, source: "CSV брокера", status: "Исполнено" },
  { date: "2026-03-09", portfolioId: "core", ticker: "PHOR", name: "ФосАгро", type: "buy", quantity: 12, price: 6410, grossAmount: -76920, fee: -62, source: "Ручной ввод", status: "Исполнено" },
  { date: "2026-03-06", portfolioId: "global", ticker: "AAPL", name: "Apple", type: "sell", quantity: 6, price: 221.4, grossAmount: 1328.4, fee: -1.1, source: "Ручной ввод", status: "Исполнено" },
  { date: "2026-03-04", portfolioId: "core", ticker: "CASH", name: "Пополнение счета", type: "deposit", quantity: null, price: null, grossAmount: 150000, fee: 0, source: "Банковский перевод", status: "Зачислено" },
  { date: "2026-03-01", portfolioId: "income", ticker: "BROKER", name: "Комиссия брокера", type: "fee", quantity: null, price: null, grossAmount: -890, fee: 0, source: "Импорт отчета", status: "Списано" },
];

const incomeSchedule = [
  { date: "2026-03-28", portfolioId: "income", ticker: "SU26238RMFS4", name: "ОФЗ 26238", type: "coupon", amount: 18420, amountPerUnit: 59.42, status: "upcoming", quantity: 310 },
  { date: "2026-04-04", portfolioId: "core", ticker: "LKOH", name: "ЛУКОЙЛ", type: "dividend", amount: 12800, amountPerUnit: 492.3, status: "upcoming", quantity: 26 },
  { date: "2026-04-10", portfolioId: "income", ticker: "RU000A108MZ6", name: "ЕвроТранс 001P-07", type: "coupon", amount: 9140, amountPerUnit: 114.25, status: "upcoming", quantity: 80 },
  { date: "2026-04-16", portfolioId: "income", ticker: "SU26212RMFS9", name: "ОФЗ 26212", type: "coupon", amount: 12140, amountPerUnit: 54.2, status: "upcoming", quantity: 224 },
  { date: "2026-05-07", portfolioId: "core", ticker: "SBER", name: "Сбербанк", type: "dividend", amount: 16860, amountPerUnit: 35.5, status: "planned", quantity: 475 },
  { date: "2026-05-15", portfolioId: "global", ticker: "AAPL", name: "Apple", type: "dividend", amount: 900, amountPerUnit: 0.25, status: "planned", quantity: 42 },
  { date: "2026-03-18", portfolioId: "core", ticker: "LKOH", name: "ЛУКОЙЛ", type: "dividend", amount: 12800, amountPerUnit: 492.3, status: "paid", quantity: 26 },
  { date: "2026-03-15", portfolioId: "income", ticker: "SU26238RMFS4", name: "ОФЗ 26238", type: "coupon", amount: 18420, amountPerUnit: 59.42, status: "paid", quantity: 310 },
];

const APP_TODAY = new Date("2026-03-25T00:00:00");

const state = {
  activeType: "all",
  activeCountry: "all",
  activePreset: "all",
  activeSort: "default",
  searchQuery: "",
};

const portfolioState = {
  activePortfolioId: portfolios[0].id,
};

const tradeState = {
  activePortfolioId: "all",
  activeType: "all",
};

const incomeState = {
  activePortfolioId: "all",
  activeType: "all",
  activeStatus: "upcoming",
};

const typeFilters = [
  { id: "all", label: "Все активы" },
  { id: "stock", label: "Акции" },
  { id: "bond", label: "Облигации" },
  { id: "currency", label: "Валюты" },
  { id: "crypto", label: "Крипта" },
  { id: "commodity", label: "Сырье" },
  { id: "index", label: "Индексы" },
  { id: "fund", label: "ETF / Funds" },
];

const countryFilters = [
  { id: "all", label: "Все страны" },
  { id: "RU", label: "Россия" },
  { id: "US", label: "США" },
  { id: "Global", label: "Глобальные" },
];

const presetFilters = [
  { id: "all", label: "Все" },
  { id: "favorites", label: "Избранное" },
  { id: "gainers", label: "Лидеры роста" },
  { id: "losers", label: "Лидеры падения" },
  { id: "turnover", label: "Лидеры оборота" },
  { id: "bond_yield", label: "Облигации: доходность" },
  { id: "bond_coupon", label: "Облигации: ближайший купон" },
  { id: "bond_maturity", label: "Облигации: ближайшее погашение" },
];

const sortFilters = [
  { id: "default", label: "По умолчанию" },
  { id: "change_desc", label: "Изменение: max" },
  { id: "change_asc", label: "Изменение: min" },
  { id: "volume_desc", label: "Оборот" },
  { id: "alphabetical", label: "По алфавиту" },
];

function makeBrandVisual(domain, brandColor, brandColor2, overrides = {}) {
  return {
    logoUrl: overrides.logoUrl || `https://logo.clearbit.com/${domain}?size=512`,
    logoFallbackUrl: overrides.logoFallbackUrl || `https://www.google.com/s2/favicons?domain=${domain}&sz=256`,
    brandColor,
    brandColor2,
    ...overrides,
  };
}

function makeLocalVisual(logoPath, brandColor, brandColor2, overrides = {}) {
  return {
    logoUrl: logoPath,
    logoFallbackUrl: logoPath,
    brandColor,
    brandColor2,
    ...overrides,
  };
}

const typeVisuals = {
  bond: makeLocalVisual("/prototype/assets/logos/bond.svg", "#73c8ff", "#a78bfa"),
  crypto: makeLocalVisual("/prototype/assets/logos/crypto.svg", "#f7931a", "#7c5cff"),
  commodity: makeLocalVisual("/prototype/assets/logos/commodity.svg", "#42d6b5", "#ffb869"),
  fund: makeLocalVisual("/prototype/assets/logos/fund.svg", "#54d29a", "#d7ff6e"),
  index: makeLocalVisual("/prototype/assets/logos/index.svg", "#5ba9ff", "#ffb46c"),
};

const ofzVisual = makeLocalVisual("/prototype/assets/logos/ofz.svg", "#15b35f", "#f3c85a");

const staticVisuals = {
  SBER: makeBrandVisual("sberbank.ru", "#1db954", "#78e08f", { logoUrl: "/prototype/assets/logos/sber.svg", logoFallbackUrl: "/prototype/assets/logos/sber.svg" }),
  LKOH: makeBrandVisual("lukoil.ru", "#d62839", "#ffb067", { logoUrl: "/prototype/assets/logos/lukoil.svg", logoFallbackUrl: "/prototype/assets/logos/lukoil.svg" }),
  GAZP: makeBrandVisual("gazprom.ru", "#2f80ed", "#8ec5ff", { logoUrl: "/prototype/assets/logos/gazprom.svg", logoFallbackUrl: "/prototype/assets/logos/gazprom.svg" }),
  ROSN: makeBrandVisual("rosneft.ru", "#f2c94c", "#7f5b00", { logoUrl: "/prototype/assets/logos/rosneft.svg", logoFallbackUrl: "/prototype/assets/logos/rosneft.svg" }),
  YDEX: makeBrandVisual("yandex.ru", "#ff4d00", "#ffb36b", { logoUrl: "/prototype/assets/logos/yandex.svg", logoFallbackUrl: "/prototype/assets/logos/yandex.svg" }),
  LQDT: makeLocalVisual("/prototype/assets/logos/fund.svg", "#54d29a", "#d7ff6e"),
  IMOEX: makeLocalVisual("/prototype/assets/logos/index.svg", "#5ba9ff", "#ffb46c"),
  RGBI: makeLocalVisual("/prototype/assets/logos/index.svg", "#73c8ff", "#d6f3ff"),
  BTCUSD: makeLocalVisual("/prototype/assets/logos/bitcoin.svg", "#f7931a", "#ffd37a"),
  ETHUSD: makeLocalVisual("/prototype/assets/logos/ethereum.svg", "#7d91ff", "#d0d8ff"),
  SOLUSD: makeLocalVisual("/prototype/assets/logos/solana.svg", "#16f2c2", "#b04cff"),
  AAPL: makeBrandVisual("apple.com", "#5c6773", "#d5d9de"),
  MSFT: makeBrandVisual("microsoft.com", "#00a4ef", "#7bdff6"),
  NVDA: makeBrandVisual("nvidia.com", "#76b900", "#d4fc79"),
  PHOR: makeBrandVisual("phosagro.ru", "#16a085", "#7be7cf", { logoUrl: "/prototype/assets/logos/phosagro.svg", logoFallbackUrl: "/prototype/assets/logos/phosagro.svg" }),
  AKRN: makeBrandVisual("acron.ru", "#7f8c8d", "#cfd8dc"),
};

const issuerVisuals = {
  GTLK: makeBrandVisual("gtlk.ru", "#5c7cff", "#a5bcff"),
  RUSHYDRO: makeBrandVisual("rushydro.ru", "#19b7a0", "#9be15d"),
  RZD: makeBrandVisual("rzd.ru", "#d83a41", "#ff9e7d"),
  VTB: makeBrandVisual("vtb.ru", "#2e63ff", "#8db4ff"),
  SISTEMA: makeBrandVisual("sistema.ru", "#ff6b6b", "#ffc56b"),
  ROSSETI: makeBrandVisual("rosseti.ru", "#27ae60", "#9fe6b8"),
  NOVATEK: makeBrandVisual("novatek.ru", "#29a6ff", "#9fd9ff"),
};

const bondIssuerMatchers = [
  { pattern: /\bсбер|sber/i, visual: staticVisuals.SBER },
  { pattern: /газпром|gazprom/i, visual: staticVisuals.GAZP },
  { pattern: /лукойл|lukoil/i, visual: staticVisuals.LKOH },
  { pattern: /роснефт|rosneft/i, visual: staticVisuals.ROSN },
  { pattern: /яндекс|yandex/i, visual: staticVisuals.YDEX },
  { pattern: /фосагро|phosagro/i, visual: staticVisuals.PHOR },
  { pattern: /акрон|acron/i, visual: staticVisuals.AKRN },
  { pattern: /русгид|rushydro/i, visual: issuerVisuals.RUSHYDRO },
  { pattern: /гтлк|gtlk/i, visual: issuerVisuals.GTLK },
  { pattern: /\bржд\b|rzd/i, visual: issuerVisuals.RZD },
  { pattern: /\bвтб\b|vtb/i, visual: issuerVisuals.VTB },
  { pattern: /система|afk/i, visual: issuerVisuals.SISTEMA },
  { pattern: /россет|rosseti/i, visual: issuerVisuals.ROSSETI },
  { pattern: /новатэк|novatek/i, visual: issuerVisuals.NOVATEK },
];

function isOfzBond(ticker, item = {}) {
  const aliases = Array.isArray(item.aliases) ? item.aliases.join(" ") : "";
  return (
    item.type === "bond" &&
    item.country === "RU" &&
    (/^SU/i.test(ticker) || /офз/i.test(item.name || "") || /офз/i.test(aliases))
  );
}

function getBondIssuerVisual(ticker, item = {}) {
  const haystack = [
    ticker,
    item.name || "",
    Array.isArray(item.aliases) ? item.aliases.join(" ") : "",
  ]
    .join(" ")
    .toLowerCase();

  const match = bondIssuerMatchers.find(({ pattern }) => pattern.test(haystack));
  return match?.visual || null;
}

function getVisuals(ticker, item = {}) {
  const bondIssuerVisual = item.type === "bond" ? getBondIssuerVisual(ticker, item) : null;
  const typePreset = isOfzBond(ticker, item) ? ofzVisual : (bondIssuerVisual || typeVisuals[item.type] || {});
  const preset = staticVisuals[ticker] || {};
  return {
    ...typePreset,
    ...item,
    ...preset,
    logoUrl: preset.logoUrl || item.logoUrl || typePreset.logoUrl,
    logoFallbackUrl: preset.logoFallbackUrl || item.logoFallbackUrl || typePreset.logoFallbackUrl || item.logoUrl,
    brandColor: preset.brandColor || item.brandColor || typePreset.brandColor,
    brandColor2: preset.brandColor2 || item.brandColor2 || typePreset.brandColor2,
  };
}

function getTickerMonogram(ticker) {
  return ticker.slice(0, 2).toUpperCase();
}

function renderBrandImage(ticker, visuals, className = "", options = {}) {
  const source = visuals.logoUrl || visuals.logoFallbackUrl;
  if (!source) {
    return "";
  }

  const loading = options.loading || "lazy";
  const decoding = options.decoding || "async";
  const fetchPriorityAttr = options.fetchPriority ? ` fetchpriority="${options.fetchPriority}"` : "";
  const imageClasses = [className];
  if (source.endsWith(".svg") || source.startsWith("data:image/svg+xml")) {
    imageClasses.push("is-vector");
  }
  const classAttr = imageClasses.filter(Boolean).length ? ` class="${imageClasses.filter(Boolean).join(" ")}"` : "";
  const fallbackAttr = visuals.logoFallbackUrl && visuals.logoFallbackUrl !== source
    ? ` data-fallback="${visuals.logoFallbackUrl}"`
    : "";

  return `<img${classAttr} src="${source}" alt="${ticker}" loading="${loading}" decoding="${decoding}"${fetchPriorityAttr}${fallbackAttr} onerror="const fallback=this.dataset.fallback;if(fallback){this.classList.add('is-fallback-source');this.removeAttribute('data-fallback');this.src=fallback;return;}const host=this.closest('[data-logo-host]');if(host?.dataset.fallbackText){host.classList.add('is-fallback');host.textContent=host.dataset.fallbackText;}else{host?.remove();}" />`;
}

function renderLogo(ticker, item = {}, options = {}) {
  const visuals = getVisuals(ticker, item);
  const image = renderBrandImage(ticker, visuals, options.imageClass || "", {
    loading: options.loading,
    decoding: options.decoding,
    fetchPriority: options.fetchPriority,
  });
  const styleAttr = ` style="${getBrandStyle(visuals)}"`;
  const wrapperClasses = ["brand-logo", options.wrapperClass].filter(Boolean).join(" ");
  if (image) {
    return `<span class="${wrapperClasses}" data-logo-host data-fallback-text="${getTickerMonogram(ticker)}"${styleAttr}>${image}</span>`;
  }
  return `<span class="${[wrapperClasses, "is-fallback"].filter(Boolean).join(" ")}"${styleAttr}>${getTickerMonogram(ticker)}</span>`;
}

function getBrandStyle(visuals = {}) {
  return `--brand-color: ${visuals.brandColor || "#64d2ff"}; --brand-color-2: ${visuals.brandColor2 || "#ff9f0a"};`;
}

function supportsBrandBackdrop(source = "") {
  return source.startsWith("/prototype/") || source.startsWith("data:image/");
}

function renderBrandBackdrop(ticker, visuals = {}, wrapperClass = "") {
  const source = visuals.logoUrl || visuals.logoFallbackUrl || "";
  if (!supportsBrandBackdrop(source)) {
    return "";
  }

  const image = renderBrandImage(ticker, visuals, "brand-watermark-media", {
    loading: "eager",
    fetchPriority: "high",
  });
  if (!image) {
    return "";
  }

  const stageClass = ["brand-stage", wrapperClass].filter(Boolean).join(" ");
  return `
    <div class="${stageClass}" aria-hidden="true">
      <div class="brand-glow"></div>
      <div class="brand-watermark" data-logo-host data-fallback-text="${getTickerMonogram(ticker)}">${image}</div>
    </div>
  `;
}

function getFavoriteOrder() {
  try {
    const value = JSON.parse(window.localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveFavoriteOrder(order) {
  window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(order));
}

function applyFavoriteState(items) {
  const favoriteOrder = getFavoriteOrder();
  const hasStoredFavorites = window.localStorage.getItem(FAVORITES_KEY) !== null;
  if (!hasStoredFavorites) {
    const initialOrder = items.filter((item) => item.favorite).map((item) => item.ticker);
    saveFavoriteOrder(initialOrder);
    return items;
  }

  const favoriteSet = new Set(favoriteOrder);
  return items.map((item) => ({
    ...item,
    favorite: favoriteSet.has(item.ticker),
  }));
}

function findInstrumentByTicker(ticker) {
  return (
    marketInstruments.find((item) => item.ticker === ticker) ||
    searchResults.find((item) => item.ticker === ticker) ||
    fallbackInstruments.find((item) => item.ticker === ticker) ||
    null
  );
}

function mergeLiveInstruments(liveItems) {
  const existingMap = new Map(marketInstruments.map((item) => [item.ticker, item]));
  const liveMap = new Map(liveItems.map((item) => [item.ticker, item]));
  const merged = [];

  for (const item of marketInstruments) {
    merged.push({ ...item, ...(liveMap.get(item.ticker) || {}) });
    liveMap.delete(item.ticker);
  }

  for (const item of liveMap.values()) {
    merged.push(item);
  }

  return merged;
}

function isSearchViewActive() {
  return state.searchQuery.trim().length >= SEARCH_MIN_QUERY;
}

function isRemoteSearchActive() {
  if (!isSearchViewActive()) {
    return false;
  }
  return shouldUseRemoteSearch(state.searchQuery);
}

function normalizeSearchText(value = "") {
  return value
    .toLowerCase()
    .replaceAll("ё", "е")
    .replace(/[^0-9a-zа-я]+/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function compactSearchText(value = "") {
  return normalizeSearchText(value).replaceAll(" ", "");
}

function buildSearchSkeleton(value = "") {
  return compactSearchText(value).replace(/[aeiouyаеёиоуыэюя]/gi, "");
}

function scoreSearchToken(token, value = "") {
  const normalizedValue = normalizeSearchText(value);
  if (!normalizedValue) {
    return 0;
  }

  const compactValue = normalizedValue.replaceAll(" ", "");
  const skeletonValue = buildSearchSkeleton(normalizedValue);
  let best = 0;

  normalizedValue.split(" ").forEach((word) => {
    if (token === word) {
      best = Math.max(best, 180);
      return;
    }
    if (word.startsWith(token)) {
      best = Math.max(best, 140 - Math.min(18, word.length - token.length));
      return;
    }
    if (word.includes(token)) {
      best = Math.max(best, 100 - Math.min(20, word.indexOf(token)));
    }
  });

  if (token === compactValue) {
    best = Math.max(best, 170);
  } else if (compactValue.startsWith(token)) {
    best = Math.max(best, 132 - Math.min(18, compactValue.length - token.length));
  } else if (compactValue.includes(token)) {
    best = Math.max(best, 92 - Math.min(18, compactValue.indexOf(token)));
  }

  const skeletonToken = buildSearchSkeleton(token);
  if (skeletonToken.length >= 3 && skeletonValue) {
    if (skeletonToken === skeletonValue) {
      best = Math.max(best, 88);
    } else if (skeletonValue.startsWith(skeletonToken)) {
      best = Math.max(best, 76 - Math.min(12, skeletonValue.length - skeletonToken.length));
    } else if (skeletonValue.includes(skeletonToken)) {
      best = Math.max(best, 62 - Math.min(10, skeletonValue.indexOf(skeletonToken)));
    }
  }

  return Math.max(best, 0);
}

function calculateSearchScore(query, values = []) {
  const tokens = normalizeSearchText(query).split(" ").filter(Boolean);
  if (!tokens.length) {
    return 0;
  }

  let total = 0;
  for (const token of tokens) {
    const tokenBest = values.reduce((best, value) => Math.max(best, scoreSearchToken(token, value)), 0);
    if (tokenBest <= 0) {
      return 0;
    }
    total += tokenBest;
  }

  return total;
}

function matchesQueryTokens(query, values = []) {
  return calculateSearchScore(query, values) > 0;
}

function getLocalSearchPool() {
  const byTicker = new Map();

  [...marketInstruments, ...fallbackInstruments].forEach((item) => {
    const existing = byTicker.get(item.ticker);
    byTicker.set(item.ticker, existing ? { ...item, ...existing } : item);
  });

  return Array.from(byTicker.values());
}

function getLocalSearchResults(query) {
  const trimmedQuery = query.trim();
  if (trimmedQuery.length < SEARCH_MIN_QUERY) {
    return [];
  }

  return getLocalSearchPool()
    .filter((item) =>
      matchesQueryTokens(trimmedQuery, [item.ticker, item.name, (item.aliases || []).join(" ")]),
    )
    .sort((left, right) => {
      const leftScore = calculateSearchScore(trimmedQuery, [left.ticker, left.name, (left.aliases || []).join(" ")]);
      const rightScore = calculateSearchScore(trimmedQuery, [right.ticker, right.name, (right.aliases || []).join(" ")]);
      return rightScore - leftScore || left.name.localeCompare(right.name, "ru");
    })
    .slice(0, 30);
}

function isBroadSearchQuery(query) {
  return /офз|облигац|bond|bonds|акци|stock|stocks|etf|fund|индек|index|indices|крипт|crypto|сырь|commodity|commodities|нефт|oil|металл|metals/i.test(
    query.trim(),
  );
}

function hasStrongLocalSearchMatch(query, items = []) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return false;
  }

  return items.some((item) => {
    const candidates = [item.ticker, item.name, ...(item.aliases || [])];
    return candidates.some((candidate) => candidate && String(candidate).trim().toLowerCase() === normalizedQuery);
  });
}

function shouldUseRemoteSearch(query, localMatches = null) {
  const trimmedQuery = query.trim();
  if (trimmedQuery.length < SEARCH_MIN_QUERY) {
    return false;
  }

  const matches = localMatches || getLocalSearchResults(trimmedQuery);
  if (!matches.length) {
    return true;
  }
  if (isBroadSearchQuery(trimmedQuery)) {
    return true;
  }
  return !hasStrongLocalSearchMatch(trimmedQuery, matches);
}

function mergeSearchResultItems(remoteItems = [], fallbackItems = []) {
  const fallbackMap = new Map(fallbackItems.map((item) => [item.ticker, item]));
  const merged = [];

  remoteItems.forEach((item) => {
    merged.push({ ...(fallbackMap.get(item.ticker) || {}), ...item });
    fallbackMap.delete(item.ticker);
  });

  fallbackItems.forEach((item) => {
    if (fallbackMap.has(item.ticker)) {
      merged.push(item);
    }
  });

  return merged.slice(0, 30);
}

function formatSearchSourceSummary(remoteSources = [], hasLocalMatches = false) {
  const sources = hasLocalMatches ? ["локальный каталог"] : [];

  remoteSources.forEach((source) => {
    if (source && !sources.includes(source)) {
      sources.push(source);
    }
  });

  return sources.join(", ");
}

function updateLocalSearchPreview(query) {
  const localMatches = applyFavoriteState(getLocalSearchResults(query));
  searchResults = localMatches;
  searchSourceSummary = formatSearchSourceSummary([], localMatches.length > 0);
}

function setModalOpen(isOpen) {
  document.body.classList.toggle("is-modal-open", isOpen);
}

function toggleFavorite(ticker) {
  const order = getFavoriteOrder();
  const index = order.indexOf(ticker);
  const referenceItem = findInstrumentByTicker(ticker);
  if (index >= 0) {
    order.splice(index, 1);
  } else {
    order.unshift(ticker);
  }
  saveFavoriteOrder(order);
  if (marketInstruments.some((item) => item.ticker === ticker)) {
    marketInstruments = marketInstruments.map((item) =>
      item.ticker === ticker ? { ...item, favorite: !item.favorite } : item,
    );
  } else if (referenceItem) {
    marketInstruments = [{ ...referenceItem, favorite: true }, ...marketInstruments];
  }
  searchResults = searchResults.map((item) =>
    item.ticker === ticker ? { ...item, favorite: !item.favorite } : item,
  );
  rerenderMarket();
}

function renderMetricCards(elementId, items) {
  const container = document.getElementById(elementId);
  container.innerHTML = items
    .map(
      (item) => `
        <article class="metric-card">
          <div class="metric-label">${item.label}</div>
          <div class="metric-value ${item.tone === "positive" ? "is-positive" : item.tone === "negative" ? "is-negative" : ""}">${item.value}</div>
          <div class="metric-footnote">${item.footnote}</div>
        </article>
      `,
    )
    .join("");
}

function renderPositions() {
  const container = document.getElementById("positions-table");
  const rows = positions
    .map(
      (item) => `
        <div class="table-row is-clickable" data-ticker="${item.caption.split(" • ")[0]}">
          <div class="asset-cell">
            ${renderLogo(item.caption.split(" • ")[0])}
            <div class="asset-meta">
              <div class="asset-name">${item.name}</div>
              <div class="asset-caption">${item.caption}</div>
            </div>
          </div>
          <div>${item.share}</div>
          <div>${item.avgPrice}</div>
          <div>${item.value}</div>
          <div class="${item.pnl.startsWith("-") ? "is-negative" : "is-positive"}">${item.pnl}</div>
        </div>
      `,
    )
    .join("");

  container.innerHTML = `
    <div class="table">
      <div class="table-row table-head">
        <div>Инструмент</div>
        <div>Доля</div>
        <div>Средняя</div>
        <div>Стоимость</div>
        <div>PnL</div>
      </div>
      ${rows}
    </div>
  `;
}

function renderStackList(elementId, items) {
  const container = document.getElementById(elementId);
  container.innerHTML = items
    .map(
      (item) => `
        <article class="stack-item">
          <div class="item-top">
            <div class="item-title">${item.title}</div>
            <div class="tag">${item.tag}</div>
          </div>
          <div class="item-meta">${item.meta}</div>
        </article>
      `,
    )
    .join("");
}

function renderWatchlist() {
  const container = document.getElementById("watchlist-list");
  container.innerHTML = watchlist
    .map(
      (item) => `
        <div class="watchlist-item">
          <div>
            <div class="watchlist-name">${item.name}</div>
            <div class="watchlist-meta">${item.meta}</div>
          </div>
          <div class="watchlist-move ${item.move.startsWith("-") ? "is-negative" : "is-positive"}">${item.move}</div>
        </div>
      `,
    )
    .join("");
}

function formatChange(change) {
  const sign = change > 0 ? "+" : "";
  return `${sign}${change.toFixed(2)}%`;
}

function formatMoney(value, currency = "RUB", digits = 0) {
  const amount = Number(value) || 0;
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency,
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(amount);
}

function formatSignedMoney(value, currency = "RUB", digits = 0) {
  const amount = Number(value) || 0;
  const sign = amount > 0 ? "+" : "";
  return `${sign}${formatMoney(amount, currency, digits)}`;
}

function formatPercentValue(value, digits = 1) {
  const amount = Number(value) || 0;
  const sign = amount > 0 ? "+" : "";
  return `${sign}${amount.toFixed(digits)}%`;
}

function formatVolume(volume) {
  return volume ? `${volume.toFixed(1)}B` : "n/a";
}

function parsePriceValue(price) {
  return Number(String(price).replace(/[^\d.,-]/g, "").replace(",", ".")) || 0;
}

function parseFavoriteValue(item) {
  return item.favorite ? 1 : 0;
}

function daysUntil(dateString) {
  const target = new Date(dateString);
  if (Number.isNaN(target.getTime())) {
    return Number.POSITIVE_INFINITY;
  }
  return Math.round((target - APP_TODAY) / (1000 * 60 * 60 * 24));
}

function formatShortDate(dateString) {
  const target = new Date(dateString);
  if (Number.isNaN(target.getTime())) {
    return "дата уточняется";
  }
  return target.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  });
}

function formatTradeType(type) {
  const labels = {
    buy: "Покупка",
    sell: "Продажа",
    dividend: "Дивиденд",
    coupon: "Купон",
    fee: "Комиссия",
    deposit: "Пополнение",
    withdrawal: "Вывод",
  };
  return labels[type] || type;
}

function formatIncomeType(type) {
  return type === "coupon" ? "Купон" : "Дивиденд";
}

function inferCurrencyByTicker(ticker) {
  return ["AAPL", "NVDA", "MSFT", "NTR", "CF", "MOS", "US91282CGV72", "BTCUSD", "ETHUSD", "SOLUSD", "XAUUSD", "BRENT", "WTI", "URALS", "GC.F", "SI.F", "HG.F", "PL.F", "PA.F"].includes(ticker) ? "USD" : "RUB";
}

function formatInstrumentPrice(value, ticker, digits = 2) {
  return formatMoney(value, inferCurrencyByTicker(ticker), digits);
}

function inferHoldingType(caption = "") {
  const normalized = caption.toLowerCase();
  if (normalized.includes("облигац")) return "bond";
  if (normalized.includes("фонд")) return "fund";
  if (normalized.includes("крипт")) return "crypto";
  if (normalized.includes("сырье")) return "commodity";
  return "stock";
}

function formatOptionalNumber(value, digits = 2) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    return "n/a";
  }
  return parsed.toFixed(digits).replace(/\.?0+$/, "");
}

function formatDaysLabel(dateString) {
  const days = daysUntil(dateString);
  return Number.isFinite(days) ? `через ${days} дн.` : "дата уточняется";
}

function formatBondMeta(item) {
  return `Цена ${formatOptionalNumber(item.percentPrice, 3)}% от номинала • номинал ${item.faceValue ?? 1000} ₽ • НКД ${formatOptionalNumber(item.accruedInt, 2)} ₽ • купон ${formatDaysLabel(item.couponDate)}`;
}

function normalizeHistory(history = []) {
  return history
    .map((point, index) => {
      const close = Number(point.close);
      const previousClose = index > 0 ? Number(history[index - 1].close) : close;
      const open = Number(point.open ?? previousClose);
      const high = Number(point.high ?? Math.max(open, close));
      const low = Number(point.low ?? Math.min(open, close));
      if (![open, high, low, close].every(Number.isFinite)) {
        return null;
      }
      return {
        date: point.date || "",
        open,
        high,
        low,
        close,
      };
    })
    .filter(Boolean);
}

function createChartGeometry(history, expanded = false) {
  const width = expanded ? 1320 : 600;
  const height = expanded ? 520 : 220;
  const paddingX = expanded ? 36 : 20;
  const paddingY = expanded ? 26 : 16;
  const highs = history.map((point) => point.high);
  const lows = history.map((point) => point.low);
  const min = Math.min(...lows);
  const max = Math.max(...highs);
  const range = max - min || 1;
  const innerWidth = width - paddingX * 2;
  const innerHeight = height - paddingY * 2;

  const scaleX = (index) => paddingX + (index / Math.max(history.length - 1, 1)) * innerWidth;
  const scaleY = (value) => paddingY + innerHeight - ((value - min) / range) * innerHeight;

  return { width, height, paddingX, paddingY, innerWidth, innerHeight, scaleX, scaleY };
}

function renderChartGrid(width, height, paddingX, paddingY) {
  return [0.15, 0.4, 0.65, 0.9]
    .map((ratio) => {
      const y = paddingY + (height - paddingY * 2) * ratio;
      return `<line x1="${paddingX}" y1="${y.toFixed(1)}" x2="${(width - paddingX).toFixed(1)}" y2="${y.toFixed(1)}" class="chart-grid-line"></line>`;
    })
    .join("");
}

function getCurrentDetailSeries() {
  if (!detailPayload) {
    return [];
  }

  return normalizeHistory((detailPayload.historyByTimeframe || {})[detailChartTimeframe] || []);
}

function inferCurrencyByQuote(quote = {}) {
  const price = String(quote.price || "");
  if (price.includes("$")) return "USD";
  if (price.includes("€")) return "EUR";
  if (price.includes("₽")) return "RUB";
  return inferCurrencyByTicker(quote.ticker || "");
}

function formatDayChangeSummary(quote = {}) {
  const percentPart = formatChange(Number(quote.change) || 0);
  if (quote.changeAmount == null || !Number.isFinite(Number(quote.changeAmount))) {
    return percentPart;
  }

  return `${formatSignedMoney(Number(quote.changeAmount), inferCurrencyByQuote(quote), 2)} • ${percentPart}`;
}

function getChartPriceDigits(value) {
  if (!Number.isFinite(Number(value))) {
    return 2;
  }

  const [, fraction = ""] = String(value).split(".");
  return Math.min(Math.max(fraction.length, 2), 4);
}

function parseHistoryDateValue(dateString) {
  const raw = String(dateString || "").trim();
  if (!raw) {
    return null;
  }

  const normalized = raw.includes("T") ? raw : raw.replace(" ", "T");
  const parsed = new Date(normalized);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function isIntradayTimeframe(timeframe = detailChartTimeframe) {
  return ["1m", "5m", "10m", "30m", "1h", "4h"].includes(timeframe);
}

function isLiveRefreshableTimeframe(timeframe = detailChartTimeframe) {
  return isIntradayTimeframe(timeframe) || timeframe === "1d";
}

function formatChartHoverTimestamp(dateString) {
  const raw = String(dateString || "").trim();
  if (!raw) {
    return "Дата недоступна";
  }

  const parsed = parseHistoryDateValue(raw);
  const hasTime = /(?:T|\s)\d{2}:\d{2}/.test(raw) && isIntradayTimeframe();
  if (!parsed) {
    return raw;
  }

  return parsed.toLocaleString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(hasTime
      ? {
          hour: "2-digit",
          minute: "2-digit",
        }
      : {}),
  });
}

function renderChartHoverLayer() {
  return `
    <div class="chart-hover-layer" data-chart-hover-layer aria-hidden="true">
      <div class="chart-crosshair" data-chart-crosshair></div>
      <div class="chart-marker" data-chart-marker></div>
      <div class="chart-tooltip" data-chart-tooltip data-align="left">
        <div class="chart-tooltip-label">Цена</div>
        <div class="chart-tooltip-value" data-chart-tooltip-price></div>
        <div class="chart-tooltip-meta" data-chart-tooltip-date></div>
      </div>
    </div>
  `;
}

function clearDetailChartHover(chartCanvas = document.querySelector("[data-detail-chart-slot] [data-chart-canvas]")) {
  detailHoverIndex = null;
  const hoverLayer = chartCanvas?.querySelector("[data-chart-hover-layer]");
  if (hoverLayer) {
    hoverLayer.classList.remove("is-visible");
  }
}

function syncDetailChartHover(chartCanvas, index) {
  const chartPlot = chartCanvas?.querySelector("[data-chart-plot]");
  const hoverLayer = chartCanvas?.querySelector("[data-chart-hover-layer]");
  const crosshair = chartCanvas?.querySelector("[data-chart-crosshair]");
  const marker = chartCanvas?.querySelector("[data-chart-marker]");
  const tooltip = chartCanvas?.querySelector("[data-chart-tooltip]");
  const tooltipPrice = chartCanvas?.querySelector("[data-chart-tooltip-price]");
  const tooltipDate = chartCanvas?.querySelector("[data-chart-tooltip-date]");
  const series = getCurrentDetailSeries();
  const point = series[index];

  if (!chartPlot || !hoverLayer || !crosshair || !marker || !tooltip || !tooltipPrice || !tooltipDate || !point) {
    clearDetailChartHover(chartCanvas);
    return;
  }

  const plotRect = chartPlot.getBoundingClientRect();
  if (!plotRect.width || !plotRect.height) {
    clearDetailChartHover(chartCanvas);
    return;
  }

  const geometry = createChartGeometry(series, detailChartExpanded);
  const x = (geometry.scaleX(index) / geometry.width) * plotRect.width;
  const y = (geometry.scaleY(point.close) / geometry.height) * plotRect.height;
  const quote = detailPayload?.quote || {};
  const alignment = x > plotRect.width * 0.72 ? "right" : x < plotRect.width * 0.28 ? "left" : "center";

  detailHoverIndex = index;
  hoverLayer.classList.add("is-visible");
  crosshair.style.left = `${x}px`;
  marker.style.left = `${x}px`;
  marker.style.top = `${y}px`;
  tooltip.style.left = `${x}px`;
  tooltip.dataset.align = alignment;
  tooltipPrice.textContent = formatMoney(point.close, inferCurrencyByQuote(quote), getChartPriceDigits(point.close));
  tooltipDate.textContent = formatChartHoverTimestamp(point.date);
}

function updateDetailChartHover(chartCanvas, clientX) {
  const chartPlot = chartCanvas?.querySelector("[data-chart-plot]");
  const series = getCurrentDetailSeries();
  if (!chartPlot || !series.length) {
    clearDetailChartHover(chartCanvas);
    return;
  }

  const plotRect = chartPlot.getBoundingClientRect();
  if (!plotRect.width) {
    clearDetailChartHover(chartCanvas);
    return;
  }

  const geometry = createChartGeometry(series, detailChartExpanded);
  const clampedX = Math.min(Math.max(clientX - plotRect.left, 0), plotRect.width);
  const svgX = (clampedX / plotRect.width) * geometry.width;
  const rawIndex = Math.round(((svgX - geometry.paddingX) / Math.max(geometry.innerWidth, 1)) * Math.max(series.length - 1, 1));
  const nextIndex = Math.max(0, Math.min(series.length - 1, rawIndex));

  syncDetailChartHover(chartCanvas, nextIndex);
}

function renderLineChart(history, expanded = false, idPrefix = "detail-chart") {
  const series = normalizeHistory(history);
  if (!series.length) {
    return `<div class="chart-empty">История пока недоступна для этого инструмента.</div>`;
  }

  const { width, height, paddingX, paddingY, scaleX, scaleY } = createChartGeometry(series, expanded);
  const points = series.map((point, index) => ({ x: scaleX(index), y: scaleY(point.close) }));
  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)},${point.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${points[points.length - 1].x.toFixed(1)},${(height - paddingY).toFixed(1)} L${points[0].x.toFixed(1)},${(height - paddingY).toFixed(1)} Z`;
  const gradientId = `${idPrefix}-${expanded ? "expanded" : "compact"}-line`;

  return `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="${gradientId}" x1="0" x2="1">
          <stop offset="0%" stop-color="#64d2ff" />
          <stop offset="100%" stop-color="#ff9f0a" />
        </linearGradient>
      </defs>
      <g class="chart-grid">${renderChartGrid(width, height, paddingX, paddingY)}</g>
      <path d="${areaPath}" fill="url(#${gradientId})" opacity="${expanded ? 0.18 : 0.14}"></path>
      <path d="${linePath}" fill="none" stroke="url(#${gradientId})" stroke-width="${expanded ? 4 : 3.5}" stroke-linecap="round"></path>
      <circle cx="${points[points.length - 1].x.toFixed(1)}" cy="${points[points.length - 1].y.toFixed(1)}" r="${expanded ? 4.5 : 4}" fill="#ffb04e"></circle>
    </svg>
  `;
}

function renderCandlestickChart(history, expanded = false) {
  const series = normalizeHistory(history);
  if (!series.length) {
    return `<div class="chart-empty">История пока недоступна для этого инструмента.</div>`;
  }

  const { width, height, paddingX, paddingY, innerWidth, scaleX, scaleY } = createChartGeometry(series, expanded);
  const candleWidth = Math.max(expanded ? 10 : 8, Math.min(expanded ? 18 : 14, innerWidth / Math.max(series.length, 1) * 0.58));

  const candles = series
    .map((point, index) => {
      const x = scaleX(index);
      const wickTop = scaleY(point.high);
      const wickBottom = scaleY(point.low);
      const openY = scaleY(point.open);
      const closeY = scaleY(point.close);
      const rising = point.close >= point.open;
      const bodyTop = Math.min(openY, closeY);
      const bodyHeight = Math.max(Math.abs(closeY - openY), 2);
      const bodyColor = rising ? "#54e0a6" : "#ff8b7d";
      return `
        <line x1="${x.toFixed(1)}" y1="${wickTop.toFixed(1)}" x2="${x.toFixed(1)}" y2="${wickBottom.toFixed(1)}" class="chart-wick ${rising ? "is-rising" : "is-falling"}"></line>
        <rect x="${(x - candleWidth / 2).toFixed(1)}" y="${bodyTop.toFixed(1)}" width="${candleWidth.toFixed(1)}" height="${bodyHeight.toFixed(1)}" rx="2" fill="${bodyColor}" opacity="0.96"></rect>
      `;
    })
    .join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <g class="chart-grid">${renderChartGrid(width, height, paddingX, paddingY)}</g>
      ${candles}
    </svg>
  `;
}

function renderChartGraphic(history, { expanded = false, idPrefix = "detail-chart" } = {}) {
  return detailChartMode === "candles"
    ? renderCandlestickChart(history, expanded)
    : renderLineChart(history, expanded, idPrefix);
}

function getActiveChartTimeframe() {
  return CHART_TIMEFRAME_OPTIONS.find((option) => option.id === detailChartTimeframe) || CHART_TIMEFRAME_OPTIONS[6];
}

function renderChartModeSwitch() {
  return `
    <div class="chart-mode-switch" role="group" aria-label="Тип графика">
      <button class="chart-mode-btn ${detailChartMode === "line" ? "is-active" : ""}" type="button" data-chart-mode="line">Линия</button>
      <button class="chart-mode-btn ${detailChartMode === "candles" ? "is-active" : ""}" type="button" data-chart-mode="candles">Свечи</button>
    </div>
  `;
}

function renderChartRangeSwitch() {
  if (!detailChartExpanded) {
    return "";
  }

  return `
    <div class="chart-range-panel">
      <div class="chart-range-label">Период</div>
      <div class="chart-range-switch" role="group" aria-label="Таймфрейм">
        ${CHART_TIMEFRAME_OPTIONS.map((option) => `<button class="chart-range-btn ${detailChartTimeframe === option.id ? "is-active" : ""}" type="button" data-chart-range="${option.id}">${option.label}</button>`).join("")}
      </div>
    </div>
  `;
}

function renderDetailChart(history = []) {
  const scopedHistory = normalizeHistory(history);
  const activeTimeframe = getActiveChartTimeframe();
  const expandedLabel = detailChartExpanded ? "Свернуть" : "Развернуть";
  const historyCount = scopedHistory.length;
  const unitsLabel = detailChartMode === "candles" ? "свечей" : "точек";
  const caption = detailHistoryLoading
    ? `Подтягиваю историю • таймфрейм ${activeTimeframe.label}`
    : historyCount
      ? `${historyCount} ${unitsLabel} • таймфрейм ${activeTimeframe.label} • наведение показывает цену и дату точки • клик по графику ${detailChartExpanded ? "сворачивает" : "разворачивает"} карточку`
      : `История пока недоступна для таймфрейма ${activeTimeframe.label.toLowerCase()}`;
  const chartBody = historyCount
    ? renderChartGraphic(scopedHistory, { expanded: detailChartExpanded, idPrefix: `detail-${selectedTicker || "chart"}` })
    : `<div class="chart-empty">${detailHistoryLoading ? "Загружаю историю…" : "История пока недоступна для этого инструмента."}</div>`;

  return `
    <div class="mini-chart ${detailChartExpanded ? "is-expanded" : ""}">
      <div class="chart-toolbar">
        <div class="chart-toolbar-copy">
          <div class="chart-title">График цены</div>
          <div class="chart-caption">${caption}</div>
        </div>
        <div class="chart-toolbar-actions ${detailChartExpanded ? "is-expanded" : ""}">
          <div class="chart-toolbar-topline">
            ${renderChartModeSwitch()}
            <button class="chart-expand-btn" type="button" data-chart-expand="true">${expandedLabel}</button>
          </div>
          ${renderChartRangeSwitch()}
        </div>
      </div>
      <button class="chart-canvas" type="button" data-chart-canvas="true" data-chart-expand="true" aria-label="${expandedLabel} график">
        <div class="chart-plot" data-chart-plot>
          ${chartBody}
          ${historyCount ? renderChartHoverLayer() : ""}
        </div>
      </button>
    </div>
  `;
}

function hasHistoryForTimeframe(timeframe) {
  return Boolean(detailPayload && Object.prototype.hasOwnProperty.call(detailPayload.historyByTimeframe || {}, timeframe));
}

function ensureDetailHistoryLoaded(timeframe) {
  if (!selectedTicker || !detailPayload) {
    return;
  }

  if (hasHistoryForTimeframe(timeframe)) {
    detailHistoryLoading = false;
    updateDetailChartSlot();
    return;
  }

  detailHistoryLoading = true;
  updateDetailChartSlot();
  loadInstrumentHistory(selectedTicker, detailRequestToken, timeframe);
}

function renderFilterGroup(elementId, items, activeId, key) {
  const container = document.getElementById(elementId);
  container.innerHTML = items
    .map(
      (item) => `
        <button class="${elementId.includes("preset") || elementId.includes("sort") ? "preset-chip" : "filter-chip"} ${item.id === activeId ? "is-active" : ""}" type="button" data-filter-key="${key}" data-filter-value="${item.id}">
          ${item.label}
        </button>
      `,
    )
    .join("");
}

function renderSelectionChips(elementId, items, activeId, dataAttribute) {
  const container = document.getElementById(elementId);
  if (!container) {
    return;
  }
  container.innerHTML = items
    .map(
      (item) => `
        <button class="filter-chip ${item.id === activeId ? "is-active" : ""}" type="button" data-${dataAttribute}="${item.id}">
          ${item.label}
        </button>
      `,
    )
    .join("");
}

function buildMarketSummary() {
  const strongMoves = marketInstruments.filter((item) => Math.abs(item.change) >= 2).length;
  return [
    {
      label: "Тикеров под наблюдением",
      value: String(marketInstruments.length),
      footnote: marketDataMode === "live" ? `Живые данные: ${marketSourceSummary}` : "Демо-режим до запуска live-сервера",
      tone: "neutral",
    },
    {
      label: "В избранном",
      value: String(marketInstruments.filter((item) => item.favorite).length),
      footnote: "Персональный список быстрой реакции",
      tone: "positive",
    },
    {
      label: "Активных алертов",
      value: String(marketInstruments.filter((item) => item.alert && item.alert !== "Без алерта").length),
      footnote: "Цена, отчет, купон, размещение",
      tone: "positive",
    },
    {
      label: "Сильных движений",
      value: String(strongMoves),
      footnote: "Инструменты с движением от 2% за сессию",
      tone: strongMoves > 0 ? "negative" : "neutral",
    },
  ];
}

function getFilteredInstruments() {
  const isSearchView = isSearchViewActive();
  let items = isSearchView ? [...searchResults] : [...marketInstruments];

  if (!isSearchView && state.activeType !== "all") {
    items = items.filter((item) => item.type === state.activeType);
  }

  if (!isSearchView && state.activeCountry !== "all") {
    items = items.filter((item) => item.country === state.activeCountry);
  }

  if (state.searchQuery.trim()) {
    const query = state.searchQuery.trim();
    items = items.filter(
      (item) =>
        matchesQueryTokens(query, [item.ticker, item.name, (item.aliases || []).join(" ")]),
    );
  }

  switch (isSearchView ? "all" : state.activePreset) {
    case "all":
      break;
    case "favorites":
      items = items.filter((item) => item.favorite);
      break;
    case "gainers":
      items = items.sort((a, b) => b.change - a.change).slice(0, 8);
      break;
    case "losers":
      items = items.sort((a, b) => a.change - b.change).slice(0, 8);
      break;
    case "turnover":
      items = items.sort((a, b) => b.volume - a.volume).slice(0, 8);
      break;
    case "bond_yield":
      items = items.filter((item) => item.type === "bond").sort((a, b) => (b.yield || 0) - (a.yield || 0));
      break;
    case "bond_coupon":
      items = items.filter((item) => item.type === "bond").sort((a, b) => daysUntil(a.couponDate) - daysUntil(b.couponDate));
      break;
    case "bond_maturity":
      items = items.filter((item) => item.type === "bond").sort((a, b) => daysUntil(a.maturityDate) - daysUntil(b.maturityDate));
      break;
    default:
      break;
  }

  switch (state.activeSort) {
    case "default":
      break;
    case "change_desc":
      items.sort((a, b) => b.change - a.change);
      break;
    case "change_asc":
      items.sort((a, b) => a.change - b.change);
      break;
    case "price_desc":
      items.sort((a, b) => parsePriceValue(b.price) - parsePriceValue(a.price));
      break;
    case "price_asc":
      items.sort((a, b) => parsePriceValue(a.price) - parsePriceValue(b.price));
      break;
    case "volume_desc":
      items.sort((a, b) => b.volume - a.volume);
      break;
    case "volume_asc":
      items.sort((a, b) => a.volume - b.volume);
      break;
    case "country_desc":
      items.sort((a, b) => b.country.localeCompare(a.country, "ru"));
      break;
    case "country_asc":
      items.sort((a, b) => a.country.localeCompare(b.country, "ru"));
      break;
    case "alert_desc":
      items.sort((a, b) => b.alert.localeCompare(a.alert, "ru"));
      break;
    case "alert_asc":
      items.sort((a, b) => a.alert.localeCompare(b.alert, "ru"));
      break;
    case "favorite_desc":
      items.sort((a, b) => parseFavoriteValue(b) - parseFavoriteValue(a));
      break;
    case "favorite_asc":
      items.sort((a, b) => parseFavoriteValue(a) - parseFavoriteValue(b));
      break;
    case "alphabetical":
      items.sort((a, b) => a.name.localeCompare(b.name, "ru"));
      break;
    default:
      break;
  }

  return items;
}

function buildMarketHint(items) {
  const presetLabels = {
    all: "активов",
    favorites: "избранных инструментов",
    gainers: "лидеров роста",
    losers: "лидеров падения",
    turnover: "лидеров оборота",
    bond_yield: "облигаций с максимальной доходностью",
    bond_coupon: "облигаций с ближайшим купоном",
    bond_maturity: "облигаций с ближайшим погашением",
  };

  const typeLabel = typeFilters.find((item) => item.id === state.activeType)?.label || "Все активы";
  const countryLabel = countryFilters.find((item) => item.id === state.activeCountry)?.label || "Все страны";
  const presetLabel = presetLabels[state.activePreset];
  const searchModeText = isRemoteSearchActive()
    ? searchLoading
      ? searchResults.length
        ? "Показываю быстрые локальные совпадения и догружаю рынок…"
        : "Ищу по рынку через внешние источники…"
      : `Поиск по рынку: ${searchSourceSummary || "живой каталог"}.`
    : isSearchViewActive()
      ? `Поиск по локальному каталогу: ${searchSourceSummary || "локальный каталог"}.`
      : "";
  const modeText = isSearchViewActive()
    ? searchModeText
    : marketDataMode === "live"
      ? `Живой режим: ${marketSourceSummary}. Базовый экран показывает выбранный watchlist, а полный рынок доступен через поиск.`
      : "Сейчас открыт demo-режим. Для живых котировок запусти `python3 server.py` и открой `http://127.0.0.1:8000/`.";
  const errorText = marketErrors.length ? ` Проблемные источники: ${marketErrors.join("; ")}.` : "";
  const searchText = state.searchQuery.trim() ? ` Поиск: "${state.searchQuery.trim()}".` : "";

  return `${modeText} Сейчас показаны ${items.length} ${presetLabel}. Срез: ${typeLabel.toLowerCase()} • ${countryLabel.toLowerCase()}.${searchText} Типичные брокерские режимы, которые здесь заложены: лидеры роста, падения, оборота, а для облигаций еще доходность, ближайший купон и погашение.${errorText}`;
}

function updateMarketTimestamp() {
  const element = document.getElementById("market-updated");
  if (!element) {
    return;
  }

  if (!marketLastUpdated) {
    element.textContent = "Ожидание данных…";
    return;
  }

  const date = new Date(marketLastUpdated);
  element.textContent = `Обновлено: ${date.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })}`;
}

function renderQuotes() {
  const container = document.getElementById("quotes-table");
  const items = getFilteredInstruments();
  const sortClass = (descKey, ascKey) => {
    if (state.activeSort === descKey) return "is-desc";
    if (state.activeSort === ascKey) return "is-asc";
    return "";
  };

  document.getElementById("market-hint").textContent = buildMarketHint(items);

  const rows = items
    .map((item) => {
      const bondMeta = item.type === "bond"
        ? formatBondMeta(item)
        : `${item.market} • ${item.country} • оборот ${formatVolume(item.volume)}`;

      return `
        <div class="table-row table-market is-clickable" data-ticker="${item.ticker}">
          <div class="asset-cell">
            ${renderLogo(item.ticker, item)}
            <div class="asset-meta">
              <div class="asset-name">${item.name}</div>
              <div class="asset-caption">${item.ticker} • ${bondMeta}</div>
            </div>
          </div>
          <div>${item.price}</div>
          <div class="${item.change < 0 ? "is-negative" : "is-positive"}">${formatChange(item.change)}</div>
          <div>${formatVolume(item.volume)}</div>
          <div><span class="alert-badge">${item.alert || "Открыть"}</span></div>
          <div><span class="ticker-pill">${item.country}</span></div>
          <div><button class="fav-toggle ${item.favorite ? "is-on" : ""}" type="button">${item.favorite ? "★" : "☆"}</button></div>
        </div>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="table">
      <div class="table-row table-head table-market">
        <div class="sort-head ${sortClass("alphabetical", "default")}" data-sort-key="instrument">Инструмент</div>
        <div class="sort-head ${sortClass("price_desc", "price_asc")}" data-sort-key="price">Цена</div>
        <div class="sort-head ${sortClass("change_desc", "change_asc")}" data-sort-key="change">Изм.</div>
        <div class="sort-head ${sortClass("volume_desc", "volume_asc")}" data-sort-key="volume">Оборот</div>
        <div class="sort-head ${sortClass("alert_desc", "alert_asc")}" data-sort-key="alert">Алерт</div>
        <div class="sort-head ${sortClass("country_desc", "country_asc")}" data-sort-key="country">Страна</div>
        <div class="sort-head ${sortClass("favorite_desc", "favorite_asc")}" data-sort-key="favorite">Fav</div>
      </div>
      ${rows || `<div class="table-row table-empty">Ничего не найдено. Попробуй тикер, ISIN, название компании, валютную пару или крипту.</div>`}
    </div>
  `;
}

function renderFavorites() {
  const container = document.getElementById("favorites-list");
  const favoriteOrder = getFavoriteOrder();
  const orderMap = new Map(favoriteOrder.map((ticker, index) => [ticker, index]));
  container.innerHTML = marketInstruments
    .filter((item) => item.favorite)
    .sort((a, b) => (orderMap.get(a.ticker) ?? 999) - (orderMap.get(b.ticker) ?? 999))
    .slice(0, 6)
    .map(
      (item) => `
        <article class="stack-item is-clickable" data-ticker="${item.ticker}">
          <div class="item-top">
            <div class="asset-cell">${renderLogo(item.ticker, item)}<div class="item-title">${item.name}</div></div>
            <div class="ticker-pill">${item.ticker}</div>
          </div>
          <div class="item-meta">${item.price} • ${formatChange(item.change)} • ${item.alert}</div>
        </article>
      `,
    )
    .join("");
}

function renderBondLeaders() {
  const container = document.getElementById("bond-leaders-list");
  const bonds = marketInstruments.filter((item) => item.type === "bond" && item.couponDate && item.maturityDate);
  if (!bonds.length) {
    container.innerHTML = `<article class="stack-item"><div class="item-title">Облигации пока не загружены</div><div class="item-meta">После старта live-сервера здесь появятся ближайшие купоны, погашения и лидеры доходности.</div></article>`;
    return;
  }

  const bondYieldLeader = [...bonds].sort((a, b) => (b.yield || 0) - (a.yield || 0))[0];
  const bondCouponLeader = [...bonds].sort((a, b) => daysUntil(a.couponDate) - daysUntil(b.couponDate))[0];
  const bondMaturityLeader = [...bonds].sort((a, b) => daysUntil(a.maturityDate) - daysUntil(b.maturityDate))[0];

  const items = [
    { title: `${bondYieldLeader.name}`, meta: `Лидер доходности • ${bondYieldLeader.yield}% YTM`, tag: "Yield" },
    { title: `${bondCouponLeader.name}`, meta: `Ближайший купон • через ${daysUntil(bondCouponLeader.couponDate)} дн.`, tag: "Coupon" },
    { title: `${bondMaturityLeader.name}`, meta: `Ближайшее погашение • ${bondMaturityLeader.maturityDate}`, tag: "Maturity" },
  ];

  renderStackList("bond-leaders-list", items);
}

function getPortfolioById(portfolioId) {
  return portfolios.find((portfolio) => portfolio.id === portfolioId) || portfolios[0];
}

function getPortfolioOptions(withAllLabel = "") {
  const options = portfolios.map((portfolio) => ({
    id: portfolio.id,
    label: portfolio.name,
  }));
  return withAllLabel ? [{ id: "all", label: withAllLabel }, ...options] : options;
}

function buildAllocationRows(holdings) {
  const allocationMap = holdings.reduce((acc, holding) => {
    const bucket = (holding.caption || "").split("•")[0].trim() || "Прочее";
    acc[bucket] = acc[bucket] || { label: bucket, value: 0, count: 0 };
    acc[bucket].value += holding.share;
    acc[bucket].count += 1;
    return acc;
  }, {});

  return Object.values(allocationMap)
    .sort((a, b) => b.value - a.value)
    .map((item) => ({
      ...item,
      meta: `${item.count} поз. • ${item.value.toFixed(1)}% портфеля`,
    }));
}

function renderAllocationList(elementId, items) {
  const container = document.getElementById(elementId);
  if (!container) {
    return;
  }

  container.innerHTML = items
    .map(
      (item) => `
        <article class="allocation-item">
          <div class="allocation-top">
            <div class="item-title">${item.label}</div>
            <div class="ticker-pill">${item.value.toFixed(1)}%</div>
          </div>
          <div class="item-meta">${item.meta}</div>
          <div class="allocation-track">
            <span class="allocation-fill" style="width: ${Math.min(item.value, 100)}%"></span>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderPortfolioScreen() {
  const portfolio = getPortfolioById(portfolioState.activePortfolioId);
  const holdings = portfolioHoldings[portfolio.id] || [];
  const cashShare = portfolio.value ? (portfolio.cash / portfolio.value) * 100 : 0;
  const rebalanceItems = holdings
    .map((holding) => ({
      ...holding,
      delta: Number((holding.share - holding.target).toFixed(1)),
    }))
    .filter((holding) => Math.abs(holding.delta) >= 1)
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));

  renderMetricCards("portfolio-summary-grid", [
    { label: "Стоимость портфеля", value: formatMoney(portfolio.value), footnote: portfolio.accounts, tone: "positive" },
    { label: "Общий PnL", value: formatSignedMoney(portfolio.pnl), footnote: `${formatPercentValue(portfolio.pnlPercent)} • ${portfolio.benchmark}`, tone: portfolio.pnl >= 0 ? "positive" : "negative" },
    { label: "Будущие выплаты", value: formatMoney(portfolio.expectedIncome), footnote: "Оценка на горизонте 12 месяцев", tone: "positive" },
    { label: "Кэш и буфер", value: formatMoney(portfolio.cash), footnote: `${cashShare.toFixed(1)}% от выбранного портфеля`, tone: "neutral" },
  ]);

  renderSelectionChips("portfolio-filter-group", getPortfolioOptions(), portfolio.id, "portfolio-id");

  document.getElementById("portfolio-holdings-table").innerHTML = `
    <div class="table-scroll is-portfolio">
      <div class="table">
        <div class="table-row table-head table-portfolio">
          <div>Инструмент</div>
          <div>Доля</div>
          <div>Цель</div>
          <div>Стоимость</div>
          <div>PnL</div>
          <div>Доход</div>
        </div>
        ${holdings.map((holding) => `
          <div class="table-row table-portfolio">
            <div class="asset-cell">
              ${renderLogo(holding.ticker, { ticker: holding.ticker, name: holding.name, type: inferHoldingType(holding.caption), country: inferCurrencyByTicker(holding.ticker) === "USD" ? "US" : "RU" })}
              <div class="asset-meta">
                <div class="asset-name">${holding.name}</div>
                <div class="asset-caption">${holding.caption} • avg ${formatInstrumentPrice(holding.avgPrice, holding.ticker, 2)} • now ${formatInstrumentPrice(holding.currentPrice, holding.ticker, 2)}</div>
              </div>
            </div>
            <div>${holding.share.toFixed(1)}%</div>
            <div>${holding.target.toFixed(1)}%</div>
            <div>${formatMoney(holding.value)}</div>
            <div class="${holding.pnlPercent < 0 ? "is-negative" : "is-positive"}">${formatPercentValue(holding.pnlPercent)}</div>
            <div>${holding.expectedIncome ? formatMoney(holding.expectedIncome) : "—"}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  document.getElementById("portfolio-list").innerHTML = portfolios
    .map((item) => `
      <article class="stack-item is-clickable ${item.id === portfolio.id ? "is-active-selection" : ""}" data-portfolio-id="${item.id}">
        <div class="item-top">
          <div>
            <div class="item-title">${item.name}</div>
            <div class="item-meta">${item.strategy}</div>
          </div>
          <div class="ticker-pill">${formatPercentValue(item.pnlPercent)}</div>
        </div>
        <div class="item-meta">${formatMoney(item.value)} • ${formatMoney(item.expectedIncome)} выплат • ${item.accounts}</div>
      </article>
    `)
    .join("");

  renderAllocationList("portfolio-allocation-list", buildAllocationRows(holdings));
  renderStackList(
    "portfolio-rebalance-list",
    rebalanceItems.length
      ? rebalanceItems.map((item) => ({
          title: item.name,
          meta: `${item.delta > 0 ? "Выше цели" : "Ниже цели"} на ${Math.abs(item.delta).toFixed(1)} п.п. • сейчас ${item.share.toFixed(1)}% при цели ${item.target.toFixed(1)}%`,
          tag: item.delta > 0 ? "Trim" : "Add",
        }))
      : [{ title: "Отклонений почти нет", meta: "Текущая структура близка к целевым долям.", tag: "OK" }],
  );
  renderStackList("portfolio-focus-list", [
    { title: "Бенчмарк", meta: portfolio.benchmark, tag: "Bench" },
    { title: "Стратегия", meta: portfolio.strategy, tag: "Focus" },
    { title: "Счета", meta: portfolio.accounts, tag: "Accounts" },
  ]);
}

function getFilteredTransactions() {
  return [...transactions]
    .filter((item) => tradeState.activePortfolioId === "all" || item.portfolioId === tradeState.activePortfolioId)
    .filter((item) => tradeState.activeType === "all" || item.type === tradeState.activeType)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

function renderTradesScreen() {
  const filtered = getFilteredTransactions();
  const turnover = filtered
    .filter((item) => ["buy", "sell"].includes(item.type))
    .reduce((sum, item) => sum + Math.abs(item.grossAmount), 0);
  const incomeFlow = filtered
    .filter((item) => ["dividend", "coupon"].includes(item.type))
    .reduce((sum, item) => sum + item.grossAmount, 0);
  const commissions = filtered
    .reduce((sum, item) => sum + Math.abs(item.fee || 0) + (item.type === "fee" ? Math.abs(item.grossAmount) : 0), 0);
  const netFlow = filtered.reduce((sum, item) => sum + item.grossAmount + (item.fee || 0), 0);

  renderMetricCards("trades-summary-grid", [
    { label: "Операций в выборке", value: String(filtered.length), footnote: "Покупки, продажи, выплаты, комиссии и пополнения", tone: "neutral" },
    { label: "Оборот по сделкам", value: formatMoney(turnover), footnote: "Сумма покупок и продаж без учета cash-flow", tone: "positive" },
    { label: "Полученные выплаты", value: formatMoney(incomeFlow), footnote: "Дивиденды и купоны в этой выборке", tone: "positive" },
    { label: "Чистый денежный поток", value: formatSignedMoney(netFlow), footnote: `Комиссии: ${formatMoney(commissions)}`, tone: netFlow >= 0 ? "positive" : "negative" },
  ]);

  renderSelectionChips("trades-portfolio-filter", getPortfolioOptions("Все портфели"), tradeState.activePortfolioId, "trade-portfolio");
  renderSelectionChips("trades-type-filter", [
    { id: "all", label: "Все операции" },
    { id: "buy", label: "Покупки" },
    { id: "sell", label: "Продажи" },
    { id: "dividend", label: "Дивиденды" },
    { id: "coupon", label: "Купоны" },
    { id: "fee", label: "Комиссии" },
    { id: "deposit", label: "Пополнения" },
  ], tradeState.activeType, "trade-type");

  document.getElementById("trades-table").innerHTML = `
    <div class="table-scroll is-trades">
      <div class="table">
        <div class="table-row table-head table-trades">
          <div>Дата</div>
          <div>Портфель</div>
          <div>Инструмент</div>
          <div>Тип</div>
          <div>Объем</div>
          <div>Cash-flow</div>
          <div>Источник</div>
        </div>
        ${filtered.map((item) => {
          const portfolio = getPortfolioById(item.portfolioId);
          const quantityText = item.quantity ? `${item.quantity} шт.` : "—";
          const priceText = item.price ? formatInstrumentPrice(item.price, item.ticker, 2) : "—";
          const netAmountValue = item.grossAmount + (item.fee || 0);
          return `
            <div class="table-row table-trades">
              <div>${formatShortDate(item.date)}</div>
              <div>${portfolio.name}</div>
              <div class="asset-meta">
                <div class="asset-name">${item.name}</div>
                <div class="asset-caption">${item.ticker}</div>
              </div>
              <div><span class="alert-badge">${formatTradeType(item.type)}</span></div>
              <div>${quantityText} • ${priceText}</div>
              <div class="${netAmountValue < 0 ? "is-negative" : "is-positive"}">${formatSignedMoney(netAmountValue, "RUB", 2)}</div>
              <div class="asset-meta">
                <div>${item.source}</div>
                <div class="asset-caption">${item.status}</div>
              </div>
            </div>
          `;
        }).join("") || `<div class="table-row table-empty">Для выбранного фильтра операций пока нет.</div>`}
      </div>
    </div>
  `;

  const tradeCashflowItems = filtered
    .filter((item) => ["dividend", "coupon", "deposit"].includes(item.type))
    .slice(0, 5)
    .map((item) => ({
      title: item.name,
      meta: `${formatShortDate(item.date)} • ${formatSignedMoney(item.grossAmount, "RUB", 2)} • ${getPortfolioById(item.portfolioId).name}`,
      tag: formatTradeType(item.type),
    }));

  renderStackList(
    "trades-cashflow-list",
    tradeCashflowItems.length
      ? tradeCashflowItems
      : [{ title: "Нет cash-flow операций", meta: "Измени фильтр или дождись новых выплат.", tag: "Flow" }],
  );

  renderStackList("trades-source-list", [
    {
      title: "Импорт брокера",
      meta: `${filtered.filter((item) => item.source.includes("Импорт") || item.source.includes("CSV")).length} операций пришли из файлов и требуют маппинга полей`,
      tag: "Import",
    },
    {
      title: "Ручной ввод",
      meta: `${filtered.filter((item) => item.source === "Ручной ввод").length} операций добавлены вручную`,
      tag: "Manual",
    },
    {
      title: "Контроль комиссий",
      meta: `${formatMoney(commissions)} суммарных комиссий по текущей выборке`,
      tag: "Fees",
    },
  ]);
}

function getFilteredIncomeItems() {
  return [...incomeSchedule]
    .filter((item) => incomeState.activePortfolioId === "all" || item.portfolioId === incomeState.activePortfolioId)
    .filter((item) => incomeState.activeType === "all" || item.type === incomeState.activeType)
    .filter((item) => {
      if (incomeState.activeStatus === "all") {
        return true;
      }
      if (incomeState.activeStatus === "paid") {
        return item.status === "paid";
      }
      return item.status !== "paid";
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

function renderIncomeBars(elementId, items) {
  const container = document.getElementById(elementId);
  if (!container) {
    return;
  }

  if (!items.length) {
    container.innerHTML = `<div class="item-meta">Нет будущих выплат для текущего фильтра.</div>`;
    return;
  }

  const maxValue = Math.max(...items.map((item) => item.amount), 1);
  container.innerHTML = items
    .map((item) => `
      <div class="cashflow-bar">
        <div class="cashflow-bar-head">
          <div class="item-title">${item.label}</div>
          <div class="ticker-pill">${formatMoney(item.amount)}</div>
        </div>
        <div class="cashflow-bar-track">
          <span class="cashflow-bar-fill" style="width: ${(item.amount / maxValue) * 100}%"></span>
        </div>
      </div>
    `)
    .join("");
}

function renderIncomeScreen() {
  const filtered = getFilteredIncomeItems();
  const scopedFuture = filtered.filter((item) => item.status !== "paid" && daysUntil(item.date) >= 0);
  const next30 = scopedFuture.filter((item) => daysUntil(item.date) <= 30).reduce((sum, item) => sum + item.amount, 0);
  const next90 = scopedFuture.filter((item) => daysUntil(item.date) <= 90).reduce((sum, item) => sum + item.amount, 0);
  const paidThisMonth = filtered
    .filter((item) => item.status === "paid")
    .filter((item) => {
      const date = new Date(item.date);
      return date.getMonth() === APP_TODAY.getMonth() && date.getFullYear() === APP_TODAY.getFullYear();
    })
    .reduce((sum, item) => sum + item.amount, 0);
  const annualProjection = scopedFuture.reduce((sum, item) => sum + item.amount, 0);

  renderMetricCards("income-summary-grid", [
    { label: "Следующие 30 дней", value: formatMoney(next30), footnote: "Ближайшие дивиденды и купоны", tone: "positive" },
    { label: "Следующие 90 дней", value: formatMoney(next90), footnote: "Основной денежный поток квартала", tone: "positive" },
    { label: "Выплачено в марте", value: formatMoney(paidThisMonth), footnote: "Уже зачисленные дивиденды и купоны", tone: "neutral" },
    { label: "Годовой прогноз", value: formatMoney(annualProjection), footnote: `${scopedFuture.length} событий в очереди`, tone: "positive" },
  ]);

  renderSelectionChips("income-portfolio-filter", getPortfolioOptions("Все портфели"), incomeState.activePortfolioId, "income-portfolio");
  renderSelectionChips("income-type-filter", [
    { id: "all", label: "Все выплаты" },
    { id: "dividend", label: "Дивиденды" },
    { id: "coupon", label: "Купоны" },
  ], incomeState.activeType, "income-type");
  renderSelectionChips("income-status-filter", [
    { id: "upcoming", label: "Будущие" },
    { id: "paid", label: "Полученные" },
    { id: "all", label: "Все" },
  ], incomeState.activeStatus, "income-status");

  document.getElementById("income-table").innerHTML = `
    <div class="table-scroll is-income">
      <div class="table">
        <div class="table-row table-head table-income">
          <div>Дата</div>
          <div>Инструмент</div>
          <div>Тип</div>
          <div>Портфель</div>
          <div>Сумма</div>
          <div>Статус</div>
        </div>
        ${filtered.map((item) => `
          <div class="table-row table-income">
            <div>${formatShortDate(item.date)}</div>
            <div class="asset-meta">
              <div class="asset-name">${item.name}</div>
              <div class="asset-caption">${item.ticker} • ${item.quantity} шт. • ${formatMoney(item.amountPerUnit, inferCurrencyByTicker(item.ticker), 2)} на бумагу</div>
            </div>
            <div><span class="alert-badge">${formatIncomeType(item.type)}</span></div>
            <div>${getPortfolioById(item.portfolioId).name}</div>
            <div class="is-positive">${formatMoney(item.amount, "RUB", 2)}</div>
            <div><span class="ticker-pill">${item.status === "paid" ? "Получено" : item.status === "planned" ? "План" : "Скоро"}</span></div>
          </div>
        `).join("") || `<div class="table-row table-empty">Для текущего фильтра выплат пока нет.</div>`}
      </div>
    </div>
  `;

  const monthMap = scopedFuture.reduce((acc, item) => {
    const date = new Date(item.date);
    const label = date.toLocaleDateString("ru-RU", { month: "short", year: "2-digit" });
    acc[label] = (acc[label] || 0) + item.amount;
    return acc;
  }, {});
  const monthBars = Object.entries(monthMap)
    .slice(0, 4)
    .map(([label, amount]) => ({ label, amount }));

  renderIncomeBars("income-monthly-bars", monthBars);

  const issuerTotals = Object.values(scopedFuture.reduce((acc, item) => {
    acc[item.name] = acc[item.name] || { title: item.name, amount: 0, kind: item.type };
    acc[item.name].amount += item.amount;
    return acc;
  }, {}))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5)
    .map((item) => ({
      title: item.title,
      meta: `${formatMoney(item.amount)} на горизонте выплат • ${formatIncomeType(item.kind)}`,
      tag: "Issuer",
    }));

  renderStackList(
    "income-issuer-list",
    issuerTotals.length
      ? issuerTotals
      : [{ title: "Нет будущих выплат", meta: "Для выбранного фильтра пока не найдено дивидендов и купонов.", tag: "Queue" }],
  );
}

function renderDetailNewsItems(news = []) {
  if (news.length) {
    return news
      .map((newsItem) => `<div class="detail-item"><a class="detail-link" href="${newsItem.link}" target="_blank" rel="noreferrer">${newsItem.title}</a></div>`)
      .join("");
  }

  return `<div class="detail-item">${detailNewsLoading ? "Подбираю новости…" : "Новостей пока нет."}</div>`;
}

function updateDetailChartSlot() {
  const chartSlot = document.querySelector("[data-detail-chart-slot]");
  if (!chartSlot || !detailPayload) {
    return;
  }
  detailHoverIndex = null;
  chartSlot.innerHTML = renderDetailChart((detailPayload.historyByTimeframe || {})[detailChartTimeframe] || []);
}

function updateDetailNewsList() {
  const newsList = document.querySelector("[data-detail-news-list]");
  if (!newsList || !detailPayload) {
    return;
  }
  newsList.innerHTML = renderDetailNewsItems(detailPayload.news || []);
}

function renderInstrumentDetail(payload) {
  const modal = document.getElementById("detail-modal");
  const empty = document.getElementById("detail-empty");
  const content = document.getElementById("detail-content");
  detailPayload = {
    ...payload,
    indices: payload.indices || [],
    peers: payload.peers || [],
    historyByTimeframe: payload.historyByTimeframe || {},
    news: payload.news || [],
  };
  const quote = detailPayload.quote;
  const sourceLabel = quote.source || quote.market || "Локальные данные";
  const visuals = getVisuals(quote.ticker, quote);

  modal.hidden = false;
  empty.style.display = "none";
  document.querySelectorAll("[data-ticker]").forEach((node) => {
    node.classList.toggle("is-selected", node.dataset.ticker === quote.ticker);
  });
  content.innerHTML = `
    <div class="detail-view" style="${getBrandStyle(visuals)}">
      <div class="detail-top-shell">
        ${renderBrandBackdrop(quote.ticker, visuals, "detail-brand-stage")}
        <div class="detail-top ${detailChartExpanded ? "is-chart-expanded" : ""}">
          <div class="detail-hero">
            <div class="detail-hero-content">
              <div class="detail-hero-logo">
                ${renderLogo(quote.ticker, quote, { wrapperClass: "brand-logo-large", loading: "eager", fetchPriority: "high" })}
              </div>
              <div class="panel-kicker">${quote.ticker} • ${quote.market}</div>
              <div class="card-title">${quote.name}</div>
              <div class="detail-price">${quote.price}</div>
              <div class="detail-meta">
                Изменение за день: <span class="${quote.change < 0 ? "is-negative" : "is-positive"}">${formatDayChangeSummary(quote)}</span><br />
                Страна: ${quote.country} • Источник: ${sourceLabel}<br />
                ${quote.type === "bond" ? `Облигация: ${formatBondMeta(quote)}` : `Оборот: ${formatVolume(quote.volume)}`}
              </div>
            </div>
          </div>
          <div data-detail-chart-slot></div>
        </div>
      </div>
      <div class="detail-grid">
        <div class="detail-panel">
          <div class="detail-panel-title">Похожие активы</div>
          <div class="detail-list">
            ${(detailPayload.peers || []).map((peer) => `<div class="detail-item is-clickable" data-ticker="${peer.ticker}"><strong>${peer.name}</strong><br />${peer.price} • ${formatChange(peer.change)}</div>`).join("") || "<div class='detail-item'>Нет данных</div>"}
          </div>
        </div>
        <div class="detail-panel">
          <div class="detail-panel-title">Индексы и корзины</div>
          <div class="detail-list">
            ${(detailPayload.indices || []).map((index) => `<div class="detail-item">${index}</div>`).join("") || "<div class='detail-item'>Нет данных</div>"}
          </div>
        </div>
        <div class="detail-panel">
          <div class="detail-panel-title">Ключевые новости</div>
          <div class="detail-list" data-detail-news-list></div>
        </div>
      </div>
    </div>
  `;
  updateDetailChartSlot();
  updateDetailNewsList();
}

function mergeInstrumentHistory(extra) {
  if (!detailPayload) {
    return;
  }
  const timeframe = extra.timeframe || detailChartTimeframe;
  detailPayload = {
    ...detailPayload,
    historyByTimeframe: {
      ...(detailPayload.historyByTimeframe || {}),
      [timeframe]: extra.history || [],
    },
  };
  if (timeframe === detailChartTimeframe) {
    detailHistoryLoading = false;
    updateDetailChartSlot();
  }
}

function mergeInstrumentNews(extra) {
  if (!detailPayload) {
    return;
  }
  detailPayload = {
    ...detailPayload,
    news: extra.news || [],
  };
  detailNewsLoading = false;
  updateDetailNewsList();
}

async function loadInstrumentDetail(ticker) {
  const modal = document.getElementById("detail-modal");
  const empty = document.getElementById("detail-empty");
  const content = document.getElementById("detail-content");
  const draftQuote = findInstrumentByTicker(ticker);
  const requestToken = ++detailRequestToken;
  let extraStarted = false;
  try {
    modal.hidden = false;
    setModalOpen(true);
    selectedTicker = ticker;
    detailPayload = null;
    detailChartExpanded = false;
    detailChartTimeframe = "1d";
    detailHistoryLoading = true;
    detailNewsLoading = true;
    detailHoverIndex = null;
    empty.classList.add("is-loading");
    content.classList.add("is-loading");
    if (draftQuote) {
      empty.style.display = "none";
      renderInstrumentDetail({
        quote: draftQuote,
        indices: [],
        peers: [],
        historyByTimeframe: {},
        news: [],
      });
      loadInstrumentHistory(ticker, requestToken, detailChartTimeframe);
      loadInstrumentNews(ticker, requestToken);
      extraStarted = true;
    } else {
      empty.style.display = "block";
      empty.textContent = "Загружаю карточку инструмента…";
      content.innerHTML = "";
    }
    document.querySelectorAll("[data-ticker]").forEach((node) => {
      node.classList.toggle("is-selected", node.dataset.ticker === ticker);
    });
    const response = await fetch(`/api/instrument?ticker=${encodeURIComponent(ticker)}`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = await response.json();
    if (selectedTicker !== ticker || requestToken !== detailRequestToken) {
      return;
    }
    empty.classList.remove("is-loading");
    content.classList.remove("is-loading");
    payload.historyByTimeframe = detailPayload?.historyByTimeframe || {};
    payload.news = detailPayload?.news || [];
    renderInstrumentDetail(payload);
    if (!extraStarted) {
      loadInstrumentHistory(ticker, requestToken, detailChartTimeframe);
      loadInstrumentNews(ticker, requestToken);
    }
  } catch (error) {
    empty.classList.remove("is-loading");
    content.classList.remove("is-loading");
    if (draftQuote && detailPayload) {
      empty.style.display = "none";
      updateDetailChartSlot();
      updateDetailNewsList();
      return;
    }
    empty.style.display = "block";
    empty.textContent = "Не удалось загрузить карточку инструмента.";
    content.innerHTML = "";
    detailHistoryLoading = false;
    detailNewsLoading = false;
  }
}

async function loadInstrumentHistory(ticker, requestToken, timeframe = detailChartTimeframe) {
  try {
    const response = await fetch(`/api/instrument-history?ticker=${encodeURIComponent(ticker)}&timeframe=${encodeURIComponent(timeframe)}`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = await response.json();
    if (selectedTicker === ticker && requestToken === detailRequestToken) {
      mergeInstrumentHistory({ ...payload, timeframe: payload.timeframe || timeframe });
    }
  } catch (error) {
    if (selectedTicker === ticker && requestToken === detailRequestToken) {
      if (!detailPayload) {
        return;
      }
      detailPayload = {
        ...detailPayload,
        historyByTimeframe: {
          ...(detailPayload.historyByTimeframe || {}),
          [timeframe]: [],
        },
      };
      if (timeframe === detailChartTimeframe) {
        detailHistoryLoading = false;
        updateDetailChartSlot();
      }
    }
  }
}

async function loadInstrumentNews(ticker, requestToken) {
  try {
    const response = await fetch(`/api/instrument-news?ticker=${encodeURIComponent(ticker)}`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = await response.json();
    if (selectedTicker === ticker && requestToken === detailRequestToken) {
      mergeInstrumentNews(payload);
    }
  } catch (error) {
    if (selectedTicker === ticker && requestToken === detailRequestToken) {
      detailNewsLoading = false;
      updateDetailNewsList();
    }
  }
}

async function refreshOpenDetailCard() {
  if (!selectedTicker || !detailPayload) {
    return;
  }

  const ticker = selectedTicker;
  const requestToken = detailRequestToken;
  try {
    const response = await fetch(`/api/instrument?ticker=${encodeURIComponent(ticker)}`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const payload = await response.json();
    if (selectedTicker !== ticker || requestToken !== detailRequestToken) {
      return;
    }

    payload.historyByTimeframe = detailPayload?.historyByTimeframe || {};
    payload.news = detailPayload?.news || [];
    renderInstrumentDetail(payload);

    if (isLiveRefreshableTimeframe(detailChartTimeframe)) {
      detailHistoryLoading = true;
      updateDetailChartSlot();
      loadInstrumentHistory(ticker, requestToken, detailChartTimeframe);
    }
  } catch (error) {
    // Keep the current card snapshot if a background refresh fails.
  }
}

function rememberDetailPrefetch(key) {
  detailPrefetchCache.set(key, Date.now());
}

function shouldPrefetchDetail(key) {
  const lastPrefetch = detailPrefetchCache.get(key) || 0;
  return Date.now() - lastPrefetch >= DETAIL_PREFETCH_TTL_MS;
}

function warmVisibleDetailCards() {
  if (marketDataMode !== "live" || isRemoteSearchActive()) {
    return;
  }

  getFilteredInstruments()
    .slice(0, 4)
    .forEach((item, index) => {
      const key = `${item.ticker}:1d`;
      if (!item.ticker || !shouldPrefetchDetail(key)) {
        return;
      }

      rememberDetailPrefetch(key);
      window.setTimeout(() => {
        fetch(`/api/instrument?ticker=${encodeURIComponent(item.ticker)}`, { cache: "no-store" }).catch(() => {});
        fetch(`/api/instrument-extra?ticker=${encodeURIComponent(item.ticker)}&timeframe=1d`, { cache: "no-store" }).catch(() => {});
      }, index * 180);
    });
}

function closeInstrumentDetail() {
  document.getElementById("detail-modal").hidden = true;
  document.getElementById("detail-empty").classList.remove("is-loading");
  document.getElementById("detail-content").classList.remove("is-loading");
  selectedTicker = null;
  detailPayload = null;
  detailChartExpanded = false;
  detailHistoryLoading = false;
  detailNewsLoading = false;
  detailHoverIndex = null;
  setModalOpen(false);
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  window.localStorage.setItem("prototype-theme", theme);
}

function initThemeToggle() {
  const savedTheme = window.localStorage.getItem("prototype-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const startTheme = savedTheme || (prefersDark ? "dark" : "light");
  const toggle = document.getElementById("theme-toggle");

  applyTheme(startTheme);

  toggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
}

function initNavigation() {
  const navButtons = document.querySelectorAll("[data-screen-target]");
  const screens = document.querySelectorAll("[data-screen]");

  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.screenTarget;

      navButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");

      screens.forEach((screen) => {
        screen.classList.toggle("is-active", screen.dataset.screen === target);
      });
    });
  });
}

function renderMarketControls() {
  renderFilterGroup("type-filter-group", typeFilters, state.activeType, "type");
  renderFilterGroup("country-filter-group", countryFilters, state.activeCountry, "country");
  renderFilterGroup("preset-filter-group", presetFilters, state.activePreset, "preset");
  renderFilterGroup("sort-filter-group", sortFilters, state.activeSort, "sort");
}

function rerenderMarket() {
  renderMetricCards("market-summary-grid", buildMarketSummary());
  renderMarketControls();
  updateMarketTimestamp();
  renderQuotes();
  renderFavorites();
  renderStackList("market-alerts-list", marketAlerts);
  renderBondLeaders();
}

async function loadLiveQuotes() {
  try {
    const response = await fetch("/api/quotes", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const payload = await response.json();
    if (Array.isArray(payload.items) && payload.items.length) {
      marketInstruments = applyFavoriteState(mergeLiveInstruments(payload.items));
      marketDataMode = "live";
      marketSourceSummary = (payload.meta?.sources || []).join(", ");
      marketLastUpdated = payload.meta?.updatedAt || new Date().toISOString();
      marketErrors = payload.errors || [];
      rerenderMarket();
      warmVisibleDetailCards();
    }
  } catch (error) {
    marketDataMode = "demo";
    marketSourceSummary = "Demo data";
    marketLastUpdated = new Date().toISOString();
    marketErrors = [];
    rerenderMarket();
  }
}

async function loadSearchResults(query) {
  const trimmedQuery = query.trim();
  const requestToken = ++searchRequestToken;

  if (searchAbortController) {
    searchAbortController.abort();
    searchAbortController = null;
  }

  if (trimmedQuery.length < SEARCH_MIN_QUERY) {
    searchResults = [];
    searchLoading = false;
    searchSourceSummary = "";
    rerenderMarket();
    return;
  }

  const localMatches = applyFavoriteState(getLocalSearchResults(trimmedQuery));
  searchResults = localMatches;
  searchSourceSummary = formatSearchSourceSummary([], localMatches.length > 0);
  if (!shouldUseRemoteSearch(trimmedQuery, localMatches)) {
    searchLoading = false;
    rerenderMarket();
    return;
  }
  searchLoading = true;
  rerenderMarket();

  const controller = new AbortController();
  searchAbortController = controller;

  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(trimmedQuery)}`, {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = await response.json();
    if (requestToken !== searchRequestToken || state.searchQuery.trim() !== trimmedQuery) {
      return;
    }
    const remoteItems = applyFavoriteState(payload.items || []);
    searchResults = mergeSearchResultItems(remoteItems, localMatches);
    searchSourceSummary = formatSearchSourceSummary(payload.sources || [], localMatches.length > 0);
  } catch (error) {
    if (error?.name === "AbortError") {
      return;
    }
    if (requestToken !== searchRequestToken) {
      return;
    }
    searchResults = localMatches;
    searchSourceSummary = formatSearchSourceSummary([], localMatches.length > 0);
  } finally {
    if (requestToken === searchRequestToken) {
      if (searchAbortController === controller) {
        searchAbortController = null;
      }
      searchLoading = false;
      rerenderMarket();
    }
  }
}

function initMarketControls() {
  document.addEventListener("click", (event) => {
    const favButton = event.target.closest(".fav-toggle");
    if (favButton) {
      const row = event.target.closest("[data-ticker]");
      if (row) {
        toggleFavorite(row.dataset.ticker);
      }
      return;
    }

    const tickerRow = event.target.closest("[data-ticker]");
    if (tickerRow) {
      loadInstrumentDetail(tickerRow.dataset.ticker);
      return;
    }

    const sortHead = event.target.closest("[data-sort-key]");
    if (sortHead) {
      const { sortKey } = sortHead.dataset;
      const cycles = {
        instrument: ["alphabetical", "default"],
        price: ["price_desc", "price_asc", "default"],
        change: ["change_desc", "change_asc", "default"],
        volume: ["volume_desc", "volume_asc", "default"],
        alert: ["alert_desc", "alert_asc", "default"],
        country: ["country_desc", "country_asc", "default"],
        favorite: ["favorite_desc", "favorite_asc", "default"],
      };
      const options = cycles[sortKey] || ["default"];
      const nextIndex = (options.indexOf(state.activeSort) + 1) % options.length;
      state.activeSort = options.includes(state.activeSort) ? options[nextIndex] : options[0];
      rerenderMarket();
      return;
    }

    const target = event.target.closest("[data-filter-key]");
    if (!target) {
      return;
    }

    const { filterKey, filterValue } = target.dataset;
    if (filterKey === "type") {
      state.activeType = filterValue;
    }
    if (filterKey === "country") {
      state.activeCountry = filterValue;
    }
    if (filterKey === "preset") {
      state.activePreset = filterValue;
    }
    if (filterKey === "sort") {
      state.activeSort = filterValue;
    }

    rerenderMarket();
  });
}

function initMarketSearch() {
  const input = document.getElementById("market-search");
  const showAllButton = document.getElementById("show-all-button");

  input.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    window.clearTimeout(searchDebounceTimer);

    if (searchAbortController) {
      searchAbortController.abort();
      searchAbortController = null;
    }

    if (state.searchQuery.trim().length < SEARCH_MIN_QUERY) {
      searchResults = [];
      searchLoading = false;
      searchSourceSummary = "";
      rerenderMarket();
      return;
    }

    const localMatches = applyFavoriteState(getLocalSearchResults(state.searchQuery));
    searchResults = localMatches;
    searchSourceSummary = formatSearchSourceSummary([], localMatches.length > 0);

    if (!shouldUseRemoteSearch(state.searchQuery, localMatches)) {
      searchLoading = false;
      rerenderMarket();
      return;
    }

    searchLoading = true;
    searchDebounceTimer = window.setTimeout(() => {
      loadSearchResults(state.searchQuery);
    }, SEARCH_REMOTE_DEBOUNCE_MS);
    rerenderMarket();
  });

  showAllButton.addEventListener("click", () => {
    window.clearTimeout(searchDebounceTimer);
    if (searchAbortController) {
      searchAbortController.abort();
      searchAbortController = null;
    }
    state.activeType = "all";
    state.activeCountry = "all";
    state.activePreset = "all";
    state.activeSort = "default";
    state.searchQuery = "";
    searchResults = [];
    searchLoading = false;
    searchSourceSummary = "";
    input.value = "";
    rerenderMarket();
  });
}

function initSectionControls() {
  document.addEventListener("click", (event) => {
    const portfolioTarget = event.target.closest("[data-portfolio-id]");
    if (portfolioTarget) {
      portfolioState.activePortfolioId = portfolioTarget.dataset.portfolioId;
      renderPortfolioScreen();
      return;
    }

    const tradePortfolioTarget = event.target.closest("[data-trade-portfolio]");
    if (tradePortfolioTarget) {
      tradeState.activePortfolioId = tradePortfolioTarget.dataset.tradePortfolio;
      renderTradesScreen();
      return;
    }

    const tradeTypeTarget = event.target.closest("[data-trade-type]");
    if (tradeTypeTarget) {
      tradeState.activeType = tradeTypeTarget.dataset.tradeType;
      renderTradesScreen();
      return;
    }

    const incomePortfolioTarget = event.target.closest("[data-income-portfolio]");
    if (incomePortfolioTarget) {
      incomeState.activePortfolioId = incomePortfolioTarget.dataset.incomePortfolio;
      renderIncomeScreen();
      return;
    }

    const incomeTypeTarget = event.target.closest("[data-income-type]");
    if (incomeTypeTarget) {
      incomeState.activeType = incomeTypeTarget.dataset.incomeType;
      renderIncomeScreen();
      return;
    }

    const incomeStatusTarget = event.target.closest("[data-income-status]");
    if (incomeStatusTarget) {
      incomeState.activeStatus = incomeStatusTarget.dataset.incomeStatus;
      renderIncomeScreen();
    }
  });
}

function initDetailModal() {
  const content = document.getElementById("detail-content");
  document.getElementById("detail-close").addEventListener("click", closeInstrumentDetail);
  document.getElementById("detail-backdrop").addEventListener("click", closeInstrumentDetail);
  content.addEventListener("click", (event) => {
    const modeButton = event.target.closest("[data-chart-mode]");
    if (modeButton) {
      event.stopPropagation();
      detailChartMode = modeButton.dataset.chartMode;
      updateDetailChartSlot();
      return;
    }

    const rangeButton = event.target.closest("[data-chart-range]");
    if (rangeButton) {
      event.stopPropagation();
      detailChartTimeframe = rangeButton.dataset.chartRange;
      ensureDetailHistoryLoaded(detailChartTimeframe);
      return;
    }

    const expandTarget = event.target.closest("[data-chart-expand]");
    if (expandTarget) {
      event.stopPropagation();
      detailChartExpanded = !detailChartExpanded;
      updateDetailChartSlot();
    }
  });
  content.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") {
      return;
    }

    const chartCanvas = event.target.closest("[data-chart-canvas]");
    if (!chartCanvas) {
      clearDetailChartHover();
      return;
    }

    updateDetailChartHover(chartCanvas, event.clientX);
  });
  content.addEventListener("pointerout", (event) => {
    const chartCanvas = event.target.closest("[data-chart-canvas]");
    if (!chartCanvas) {
      return;
    }

    if (event.relatedTarget && chartCanvas.contains(event.relatedTarget)) {
      return;
    }

    clearDetailChartHover(chartCanvas);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (detailChartExpanded && detailPayload) {
        detailChartExpanded = false;
        updateDetailChartSlot();
        return;
      }
      closeInstrumentDetail();
    }
  });
}

function initAutoRefresh() {
  if (refreshTimer) {
    window.clearInterval(refreshTimer);
  }

  refreshTimer = window.setInterval(() => {
    if (marketDataMode === "live") {
      loadLiveQuotes();
      refreshOpenDetailCard();
    }
  }, AUTO_REFRESH_INTERVAL_MS);
}

renderMetricCards("summary-grid", summary);
renderPositions();
renderStackList("payments-list", payments);
renderStackList("events-list", events);
renderStackList("issues-list", issues);
renderStackList("alerts-list", alerts);
renderWatchlist();
renderPortfolioScreen();
renderTradesScreen();
renderIncomeScreen();
rerenderMarket();
initThemeToggle();
initNavigation();
initMarketControls();
initMarketSearch();
initSectionControls();
initDetailModal();
initAutoRefresh();
loadLiveQuotes();
