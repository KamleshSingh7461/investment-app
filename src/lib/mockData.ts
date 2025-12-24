export interface Stock {
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
}

export const MOCK_STOCKS: Stock[] = [
    { symbol: "SENSEX", name: "BSE SENSEX", price: 72000.45, change: 450.20, changePercent: 0.63 },
    { symbol: "RELIANCE", name: "Reliance Industries", price: 2850.50, change: -12.30, changePercent: -0.43 },
    { symbol: "TCS", name: "Tata Consultancy Svcs", price: 3980.00, change: 25.00, changePercent: 0.63 },
    { symbol: "HDFCBANK", name: "HDFC Bank Ltd", price: 1650.75, change: 10.50, changePercent: 0.64 },
    { symbol: "INFY", name: "Infosys Ltd", price: 1540.20, change: -5.60, changePercent: -0.36 },
    { symbol: "ICICIBANK", name: "ICICI Bank Ltd", price: 1020.30, change: 15.10, changePercent: 1.50 },
];
