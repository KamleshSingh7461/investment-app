"use client";
import { useState, useEffect } from "react";
import StockCard from "./StockCard";
import styles from "../app/page.module.css";
import { StockData } from "@/lib/api";
import { usePortfolio } from "@/context/PortfolioContext";
import { getQuotesAction } from "@/app/actions";

export default function LiveMarketOverview({ initialStocks }: { initialStocks: StockData[] }) {
    const { watchlist } = usePortfolio();
    const [stocks, setStocks] = useState<StockData[]>(initialStocks);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    // Fetch updated quotes when watchlist changes
    useEffect(() => {
        if (!isClient) return;

        let mounted = true;
        async function fetchWatchlist() {
            const data = await getQuotesAction(watchlist);
            if (mounted && data.length > 0) {
                setStocks(data);
            }
        }
        fetchWatchlist();
        return () => { mounted = false; };
    }, [watchlist, isClient]);

    // Simulated Ticking
    useEffect(() => {
        const interval = setInterval(() => {
            setStocks(currentStocks =>
                currentStocks.map(stock => {
                    const changePercent = (Math.random() - 0.5) * 0.2;
                    const changeAmount = stock.price * (changePercent / 100);
                    const newPrice = stock.price + changeAmount;

                    return {
                        ...stock,
                        price: newPrice,
                        change: stock.change + changeAmount,
                        changePercent: ((stock.change + changeAmount) / (stock.price - stock.change)) * 100
                    };
                })
            );
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className={styles.grid}>
            {stocks.map((stock) => (
                <StockCard key={stock.symbol} {...stock} />
            ))}
        </div>
    );
}
