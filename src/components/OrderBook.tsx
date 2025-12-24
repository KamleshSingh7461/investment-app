"use client";
import styles from "./OrderBook.module.css";

interface OrderBookProps {
    price: number;
}

export default function OrderBook({ price }: OrderBookProps) {
    // Simulate 5 bids and asks around the current price
    const bids = Array.from({ length: 5 }).map((_, i) => ({
        price: price * (1 - (i + 1) * 0.0005),
        quantity: Math.floor(Math.random() * 1000) + 10,
        orders: Math.floor(Math.random() * 10) + 1
    }));

    const asks = Array.from({ length: 5 }).map((_, i) => ({
        price: price * (1 + (i + 1) * 0.0005),
        quantity: Math.floor(Math.random() * 1000) + 10,
        orders: Math.floor(Math.random() * 10) + 1
    }));

    const totalBids = bids.reduce((acc, b) => acc + b.quantity, 0);
    const totalAsks = asks.reduce((acc, a) => acc + a.quantity, 0);

    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Market Depth (Level 2)</h3>
            <div className={styles.header}>
                <div className={styles.col}>Bid</div>
                <div className={styles.col}>Orders</div>
                <div className={styles.col}>Qty</div>
                <div className={styles.col}>Offer</div>
                <div className={styles.col}>Orders</div>
                <div className={styles.col}>Qty</div>
            </div>
            <div className={styles.body}>
                {bids.map((bid, i) => (
                    <div key={i} className={styles.row}>
                        <div className={`${styles.cell} ${styles.bidPrice}`}>{bid.price.toFixed(2)}</div>
                        <div className={styles.cell}>{bid.orders}</div>
                        <div className={styles.cell}>{bid.quantity}</div>
                        <div className={`${styles.cell} ${styles.askPrice}`}>{asks[i].price.toFixed(2)}</div>
                        <div className={styles.cell}>{asks[i].orders}</div>
                        <div className={styles.cell}>{asks[i].quantity}</div>
                    </div>
                ))}
            </div>
            <div className={styles.footer}>
                <div className={styles.totalBid}>Total: {totalBids}</div>
                <div className={styles.totalAsk}>Total: {totalAsks}</div>
            </div>
        </div>
    );
}
