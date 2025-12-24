import { getMarketData } from "@/lib/api";
import LiveMarketOverview from "@/components/LiveMarketOverview";
import SearchBox from "@/components/SearchBox";
import styles from "./page.module.css";

// Revalidate data every 60 seconds
export const revalidate = 60;

export default async function Home() {
  // Initial default list for SEO/First Load
  const stocks = await getMarketData([
    "SENSEX", "NIFTY", "RELIANCE", "TCS"
  ]);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Money Maker</h1>
        <p className={styles.subtitle}>Smart Investment for Indians</p>
      </header>

      <div className={styles.searchContainer}>
        <SearchBox />
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Your Watchlist (Live)</h2>
        <LiveMarketOverview initialStocks={stocks} />
      </section>
    </main>
  );
}
