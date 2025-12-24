import Link from "next/link";
import styles from "./StockCard.module.css";

interface StockCardProps {
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
}

export default function StockCard({ symbol, name, price, change, changePercent }: StockCardProps) {
    const isPositive = change >= 0;

    return (
        <Link href={`/stock/${symbol}`} className={styles.card}>
            <div className={styles.header}>
                <span className={styles.symbol}>{symbol}</span>
                <span className={`${styles.change} ${isPositive ? styles.up : styles.down}`}>
                    {changePercent.toFixed(2)}%
                </span>
            </div>
            <div className={styles.price}>
                <span style={{ fontSize: '0.8rem', marginRight: '8px', color: isPositive ? '#4caf50' : '#df514c' }}>
                    {isPositive ? "▲" : "▼"} {Math.abs(change).toFixed(2)}
                </span>
                ₹{price.toLocaleString("en-IN")}
            </div>
        </Link>
    );
}
