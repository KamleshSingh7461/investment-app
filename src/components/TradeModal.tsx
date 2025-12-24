"use client";
import { useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import styles from "./TradeModal.module.css";

interface TradeModalProps {
    symbol: string;
    price: number;
    isOpen: boolean;
    onClose: () => void;
    type: "BUY" | "SELL";
}

export default function TradeModal({ symbol, price, isOpen, onClose, type }: TradeModalProps) {
    const { buyStock, sellStock, balance, holdings } = usePortfolio();
    const [quantity, setQuantity] = useState(1);

    if (!isOpen) return null;

    const total = price * quantity;
    const holding = holdings.find(h => h.symbol === symbol);
    const maxSell = holding ? holding.quantity : 0;
    const maxBuy = Math.floor(balance / price);

    const handleTrade = () => {
        if (type === "BUY") {
            buyStock(symbol, price, quantity);
        } else {
            sellStock(symbol, price, quantity);
        }
        onClose();
        setQuantity(1);
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <h2 className={styles.title}>{type} {symbol}</h2>

                <div className={styles.info}>
                    <div className={styles.price}>Current Price: ₹{price.toFixed(2)}</div>
                    <div className={styles.balance}>
                        {type === "BUY" ? `Wallet: ₹${balance.toFixed(2)}` : `Owned: ${maxSell}`}
                    </div>
                </div>

                <div className={styles.inputGroup}>
                    <label>Quantity</label>
                    <div className={styles.controls}>
                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className={styles.controlBtn}>-</button>
                        <input
                            type="number"
                            value={quantity}
                            onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                            className={styles.input}
                        />
                        <button onClick={() => setQuantity(q => q + 1)} className={styles.controlBtn}>+</button>
                    </div>
                </div>

                <div className={styles.summary}>
                    <span>Total Value</span>
                    <span className={styles.total}>₹{total.toFixed(2)}</span>
                </div>

                <button
                    className={`${styles.confirmBtn} ${type === "BUY" ? styles.buy : styles.sell}`}
                    onClick={handleTrade}
                >
                    Confirm {type}
                </button>
            </div>
        </div>
    );
}
