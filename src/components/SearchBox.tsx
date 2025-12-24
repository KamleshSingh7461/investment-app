"use client";
import { useState, useEffect, useRef } from "react";
import { searchStocksAction } from "@/app/actions";
import { usePortfolio } from "@/context/PortfolioContext";
import styles from "./SearchBox.module.css";

interface SearchResult {
    symbol: string;
    name: string;
}

export default function SearchBox() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const { addToWatchlist, watchlist } = usePortfolio();
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (query.length > 1) {
                const data = await searchStocksAction(query);
                setResults(data);
                setIsOpen(true);
            } else {
                setResults([]);
                setIsOpen(false);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleAdd = (symbol: string) => {
        addToWatchlist(symbol);
        setQuery("");
        setIsOpen(false);
    };

    return (
        <div className={styles.wrapper} ref={wrapperRef}>
            <input
                type="text"
                placeholder="Search & add stocks (e.g. Reliance, TATA)"
                className={styles.input}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => query.length > 1 && setIsOpen(true)}
            />
            {isOpen && results.length > 0 && (
                <div className={styles.dropdown}>
                    {results.map((item) => {
                        const isAdded = watchlist.includes(item.symbol);
                        return (
                            <div key={item.symbol} className={styles.item}>
                                <div className={styles.info}>
                                    <span className={styles.symbol}>{item.symbol}</span>
                                    <span className={styles.name}>{item.name}</span>
                                </div>
                                <button
                                    className={`${styles.addBtn} ${isAdded ? styles.added : ""}`}
                                    onClick={() => handleAdd(item.symbol)}
                                    disabled={isAdded}
                                >
                                    {isAdded ? "Added" : "+"}
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
