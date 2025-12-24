"use client";
import { usePortfolio, Holding } from "@/context/PortfolioContext";
import styles from "./page.module.css";
import Link from "next/link";
import { useState } from "react";

export default function PortfolioPage() {
    const { balance, holdings, resetPortfolio, transactions } = usePortfolio();
    const [activeTab, setActiveTab] = useState<"holdings" | "transactions">("holdings");

    // Calculate generic total value (using average price as current price is live elsewhere)
    // In a real app we'd fetch live prices here too, but for simplicity we use avg cost
    const totalInvested = holdings.reduce((acc, h) => acc + (h.quantity * h.averagePrice), 0);
    const totalValue = balance + totalInvested;

    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <h1 className={styles.title}>Your Portfolio</h1>
                <div className={styles.balanceCard}>
                    <div className={styles.balanceLabel}>Total Value</div>
                    <div className={styles.balanceValue}>₹{totalValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</div>
                    <div className={styles.balanceBreakdown}>
                        <span>Cash: ₹{balance.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
                        <span>Invested: ₹{totalInvested.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
                    </div>
                </div>
            </header>

            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === "holdings" ? styles.activeTab : ""}`}
                    onClick={() => setActiveTab("holdings")}
                >
                    Holdings
                </button>
                <button
                    className={`${styles.tab} ${activeTab === "transactions" ? styles.activeTab : ""}`}
                    onClick={() => setActiveTab("transactions")}
                >
                    Transactions
                </button>
            </div>

            {activeTab === "holdings" && (
                <div className={styles.tableContainer}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Symbol</th>
                                <th>Qty.</th>
                                <th>Avg.</th>
                                <th>LTP</th>
                                <th>Cur. Val</th>
                                <th>P&L</th>
                            </tr>
                        </thead>
                        <tbody>
                            {holdings.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className={styles.empty}>
                                        <span style={{ display: 'block', marginBottom: '1rem' }}>Empty Portfolio</span>
                                        <Link href="/" className={styles.linkButton}>Add Funds</Link>
                                    </td>
                                </tr>
                            ) : (
                                holdings.map((h: Holding) => {
                                    // In a real app we would have live price here. 
                                    // For now, assume LTP = Avg + random drift for demo or just show Avg
                                    const ltp = h.averagePrice;
                                    const curVal = h.quantity * ltp;
                                    const pnl = 0; // Since price matches avg for this static view

                                    return (
                                        <tr key={h.symbol}>
                                            <td className={styles.symbolCell}>
                                                <Link href={`/stock/${h.symbol}`}>{h.symbol}</Link>
                                            </td>
                                            <td>{h.quantity}</td>
                                            <td>{h.averagePrice.toFixed(2)}</td>
                                            <td>{ltp.toFixed(2)}</td>
                                            <td>{curVal.toFixed(2)}</td>
                                            <td className={pnl >= 0 ? styles.up : styles.down}>
                                                {pnl.toFixed(2)} (0.00%)
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === "transactions" && (
                <div className={styles.tableContainer}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Symbol</th>
                                <th>Type</th>
                                <th>Qty.</th>
                                <th>Price</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.length === 0 ? (
                                <tr><td colSpan={6} className={styles.empty}>No transactions</td></tr>
                            ) : (
                                transactions.map(tx => (
                                    <tr key={tx.id}>
                                        <td>{new Date(tx.date).toLocaleDateString()}</td>
                                        <td className={styles.symbolCell}>{tx.symbol}</td>
                                        <td className={tx.type === "BUY" ? styles.buyText : styles.sellText}>{tx.type}</td>
                                        <td>{tx.quantity}</td>
                                        <td>{tx.price.toFixed(2)}</td>
                                        <td>{tx.total.toFixed(2)}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            <button onClick={resetPortfolio} className={styles.resetBtn}>Reset Portfolio</button>
        </main>
    );
}
