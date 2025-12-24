"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useToast } from "./ToastContext";

export interface Transaction {
    id: string;
    symbol: string;
    type: "BUY" | "SELL";
    quantity: number;
    price: number;
    total: number;
    date: number;
}

export interface Holding {
    symbol: string;
    quantity: number;
    averagePrice: number;
}

interface PortfolioContextType {
    balance: number;
    holdings: Holding[];
    transactions: Transaction[];
    buyStock: (symbol: string, price: number, quantity: number) => void;
    sellStock: (symbol: string, price: number, quantity: number) => void;
    resetPortfolio: () => void;
    watchlist: string[];
    addToWatchlist: (symbol: string) => void;
    removeFromWatchlist: (symbol: string) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: ReactNode }) {
    const [balance, setBalance] = useState(100000); // Start with ₹1,00,000
    const [holdings, setHoldings] = useState<Holding[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const { addToast } = useToast();

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem("moneyMakerPortfolio");
        if (saved) {
            const data = JSON.parse(saved);
            setBalance(data.balance);
            setHoldings(data.holdings);
            setTransactions(data.transactions);
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem("moneyMakerPortfolio", JSON.stringify({ balance, holdings, transactions }));
    }, [balance, holdings, transactions]);

    const buyStock = (symbol: string, price: number, quantity: number) => {
        const totalCost = price * quantity;
        if (balance < totalCost) {
            addToast("Insufficient funds! Add money to wallet.", "error");
            return;
        }

        setBalance(prev => prev - totalCost);

        setHoldings(prev => {
            const existing = prev.find(h => h.symbol === symbol);
            if (existing) {
                // Calculate new weighted average price
                const totalValue = (existing.quantity * existing.averagePrice) + totalCost;
                const newQuantity = existing.quantity + quantity;
                return prev.map(h => h.symbol === symbol ? { ...h, quantity: newQuantity, averagePrice: totalValue / newQuantity } : h);
            }
            return [...prev, { symbol, quantity, averagePrice: price }];
        });

        addTransaction(symbol, "BUY", quantity, price, totalCost);
        addToast(`BOUGHT ${quantity} x ${symbol}`, "success");
    };

    const sellStock = (symbol: string, price: number, quantity: number) => {
        const holding = holdings.find(h => h.symbol === symbol);
        if (!holding || holding.quantity < quantity) {
            addToast(`Insufficient holdings for ${symbol}!`, "error");
            return;
        }

        const totalValue = price * quantity;
        setBalance(prev => prev + totalValue);

        setHoldings(prev => {
            const existing = prev.find(h => h.symbol === symbol)!;
            if (existing.quantity === quantity) {
                return prev.filter(h => h.symbol !== symbol);
            }
            return prev.map(h => h.symbol === symbol ? { ...h, quantity: h.quantity - quantity } : h);
        });

        addTransaction(symbol, "SELL", quantity, price, totalValue);
        addToast(`SOLD ${quantity} x ${symbol}`, "success");
    };

    const addTransaction = (symbol: string, type: "BUY" | "SELL", quantity: number, price: number, total: number) => {
        const newTx: Transaction = {
            id: Date.now().toString(),
            symbol,
            type,
            quantity,
            price,
            total,
            date: Date.now()
        };
        setTransactions(prev => [newTx, ...prev]);
    };

    const resetPortfolio = () => {
        setBalance(100000);
        setTransactions([]);
        setHoldings([]); // Also reset holdings
        addToast("Portfolio Reset!", "info");
    };

    const addToWatchlist = (symbol: string) => {
        setWatchlist(prev => {
            if (prev.includes(symbol)) {
                addToast(`${symbol} already in watchlist`, "info");
                return prev;
            }
            addToast(`Added ${symbol} to watchlist`, "success");
            return [...prev, symbol];
        });
    };

    const removeFromWatchlist = (symbol: string) => {
        setWatchlist(prev => prev.filter(s => s !== symbol));
        addToast(`Removed ${symbol} from watchlist`, "info");
    };

    const [watchlist, setWatchlist] = useState<string[]>(["^BSESN", "^NSEI", "RELIANCE.BO", "TCS.BO"]);

    // Load watchlist separately or part of main object - let's merge into main effect
    // Actually, distinct state is cleaner but let's sync all in one go for simplicity or separate

    useEffect(() => {
        const savedItem = localStorage.getItem("moneyMakerWatchlist");
        if (savedItem) {
            setWatchlist(JSON.parse(savedItem));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("moneyMakerWatchlist", JSON.stringify(watchlist));
    }, [watchlist]);

    return (
        <PortfolioContext.Provider value={{ balance, holdings, transactions, buyStock, sellStock, resetPortfolio, watchlist, addToWatchlist, removeFromWatchlist }}>
            {children}
        </PortfolioContext.Provider>
    );
}

export function usePortfolio() {
    const context = useContext(PortfolioContext);
    if (context === undefined) {
        throw new Error("usePortfolio must be used within a PortfolioProvider");
    }
    return context;
}
