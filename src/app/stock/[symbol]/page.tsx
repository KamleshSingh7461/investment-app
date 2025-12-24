import { getStockDetails, getStockChart } from "@/lib/api";
import LiveStockDetail from "@/components/LiveStockDetail";
import { notFound } from "next/navigation";

// Revalidate every 60 seconds
export const revalidate = 60;

export default async function StockDetail({ params }: { params: Promise<{ symbol: string }> }) {
    const { symbol } = await params;
    const stock = await getStockDetails(symbol);

    if (!stock) {
        return notFound();
    }

    // Fetch chart history
    const chartData = await getStockChart(symbol);
    const safeChartData = chartData.length > 0 ? chartData : [stock.price, stock.price]; // Ensure data for chat

    return <LiveStockDetail initialStock={stock} initialChartData={safeChartData} />;
}
