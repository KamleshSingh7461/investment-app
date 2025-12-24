import yahooFinance from "yahoo-finance2";

// @ts-ignore
const client = new yahooFinance();

export interface StockData {
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    currency?: string;
    volume?: number;
    open?: number;
    dayHigh?: number;
    dayLow?: number;
    previousClose?: number;
}

export interface ChartDataPoints {
    timestamp: number;
    close: number;
}

// Map common Indian indices/stocks to Yahoo Finance symbols
const SYMBOL_MAP: Record<string, string> = {
    "SENSEX": "^BSESN",
    "NIFTY": "^NSEI",
    "RELIANCE": "RELIANCE.BO",
    "TCS": "TCS.BO",
    "HDFCBANK": "HDFCBANK.BO",
    "INFY": "INFY.BO",
    "ICICIBANK": "ICICIBANK.BO",
    "SBIN": "SBIN.BO",
    "TATAMOTORS": "TATAMOTORS.BO",
    "BAJFINANCE": "BAJFINANCE.BO",
};

export const getSymbolForQuery = (query: string) => SYMBOL_MAP[query] || query;

export async function getMarketData(symbols: string[]): Promise<StockData[]> {
    try {
        const querySymbols = symbols.map(s => SYMBOL_MAP[s] || s);
        const results = await client.quote(querySymbols);

        // Ensure results is an array even if single result
        const quotes = (Array.isArray(results) ? results : [results]) as any[];

        return quotes.map((quote: any) => ({
            symbol: Object.keys(SYMBOL_MAP).find(key => SYMBOL_MAP[key] === quote.symbol) || quote.symbol,
            name: quote.shortName || quote.longName || quote.symbol,
            price: quote.regularMarketPrice || 0,
            change: quote.regularMarketChange || 0,
            changePercent: quote.regularMarketChangePercent || 0,
            currency: quote.currency,
            volume: quote.regularMarketVolume,
            open: quote.regularMarketOpen,
            dayHigh: quote.regularMarketDayHigh,
            dayLow: quote.regularMarketDayLow,
            previousClose: quote.regularMarketPreviousClose
        }));
    } catch (error) {
        console.error("Failed to fetch market data:", error);
        return [];
    }
}

export async function getStockChart(symbol: string): Promise<number[]> {
    try {
        const querySymbol = SYMBOL_MAP[symbol] || symbol;
        // Get historical data for the last 1 month to ensure enough points
        const result = await client.historical(querySymbol, {
            period1: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
            interval: "1d",
        }) as any[]; // Cast to any[] to avoid type issues

        return result.map((quote: any) => quote.close).filter((p: any): p is number => typeof p === 'number');
    } catch (error) {
        console.error("Failed to fetch chart data:", error);
        return [];
    }
}

export async function searchStocks(query: string): Promise<StockData[]> {
    try {
        const result = await client.search(query, { newsCount: 0, quotesCount: 10 });

        return result.quotes
            .filter((q: any) => q.exchange === "NSI" || q.exchange === "BSE" || q.isYahooFinance) // Prefer Indian exchanges
            .map((quote: any) => ({
                symbol: quote.symbol,
                name: quote.shortname || quote.longname || quote.symbol,
                price: 0, // Search specific endpoint doesn't always return price, we'll fetch details later
                change: 0,
                changePercent: 0,
                currency: "INR"
            }));
    } catch (error) {
        console.error("Failed to search stocks:", error);
        return [];
    }
}

export async function getStockDetails(symbol: string): Promise<StockData | null> {
    const data = await getMarketData([symbol]);
    return data[0] || null;
}
