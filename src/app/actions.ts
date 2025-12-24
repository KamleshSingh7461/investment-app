"use server";

import { getMarketData, searchStocks } from "@/lib/api";

export async function searchStocksAction(query: string) {
    return await searchStocks(query);
}

export async function getQuotesAction(symbols: string[]) {
    if (!symbols || symbols.length === 0) return [];
    return await getMarketData(symbols);
}
