"use client";
import { useState, useEffect } from "react";
import styles from "../app/stock/[symbol]/page.module.css";
import Chart from "./Chart";
import { StockData } from "@/lib/api";
import TradeModal from "./TradeModal";
import OrderBook from "./OrderBook";

interface LiveStockDetailProps {
    initialStock: StockData;
    initialChartData: number[];
}

export default function LiveStockDetail({ initialStock, initialChartData }: LiveStockDetailProps) {
    const [stock, setStock] = useState(initialStock);
    const [chartData, setChartData] = useState(initialChartData);
    const [modalConfig, setModalConfig] = useState<{ isOpen: boolean, type: "BUY" | "SELL" }>({
        isOpen: false,
        type: "BUY"
    });

    useEffect(() => {
        const interval = setInterval(() => {
            // Random fluctuation
            const changePercent = (Math.random() - 0.5) * 0.1;
            const changeAmount = stock.price * (changePercent / 100);
            const newPrice = stock.price + changeAmount;

            setStock(prev => ({
                ...prev,
                price: newPrice,
                change: prev.change + changeAmount,
                changePercent: ((prev.change + changeAmount) / (prev.price - prev.change)) * 100
            }));

            // Update chart occasionally
            if (Math.random() > 0.7) {
                setChartData(prev => [...prev.slice(1), newPrice]);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [stock.price]);

    const isPositive = stock.change >= 0;
    const chartColor = isPositive ? "#4caf50" : "#f44336";

    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <div className={styles.titleGroup}>
                    <h1 className={styles.symbol}>{stock.symbol}</h1>
                    <h2 className={styles.name}>{stock.name}</h2>
                </div>
                <div className={styles.priceGroup}>
                    <div className={styles.price}>₹{stock.price.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</div>
                    <div className={`${styles.change} ${isPositive ? styles.up : styles.down}`}>
                        {isPositive ? "+" : ""}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                    </div>
                </div>
            </header>

            <div className={styles.gridContainer}>
                <div className={styles.chartSection}>
                    <Chart color={chartColor} data={chartData} />
                </div>
                <div className={styles.depthSection}>
                    <OrderBook price={stock.price} />
                </div>
            </div>

            <div className={styles.actions}>
                <button
                    className={`${styles.btn} ${styles.buy}`}
                    onClick={() => setModalConfig({ isOpen: true, type: "BUY" })}
                >
                    Buy {stock.symbol}
                </button>
                <button
                    className={`${styles.btn} ${styles.sell}`}
                    onClick={() => setModalConfig({ isOpen: true, type: "SELL" })}
                >
                    Sell
                </button>
            </div>

            <TradeModal
                isOpen={modalConfig.isOpen}
                onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
                type={modalConfig.type}
                symbol={stock.symbol}
                price={stock.price}
            />

            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <span>Open</span>
                    <span>{stock.open?.toFixed(2) || "-"}</span>
                </div>
                <div className={styles.statItem}>
                    <span>High</span>
                    <span>{stock.dayHigh?.toFixed(2) || "-"}</span>
                </div>
                <div className={styles.statItem}>
                    <span>Low</span>
                    <span>{stock.dayLow?.toFixed(2) || "-"}</span>
                </div>
                <div className={styles.statItem}>
                    <span>Prev. Close</span>
                    <span>{stock.previousClose?.toFixed(2) || "-"}</span>
                </div>
                <div className={styles.statItem}>
                    <span>Volume</span>
                    <span>{stock.volume?.toLocaleString() || "-"}</span>
                </div>
            </div>
        </main>
    );
}
