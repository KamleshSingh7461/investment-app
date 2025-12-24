"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePortfolio } from "@/context/PortfolioContext";
import styles from "./Navbar.module.css";

export default function Navbar() {
    const pathname = usePathname();
    const { balance } = usePortfolio();

    return (
        <nav className={styles.nav}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    Money Maker
                </Link>
                <div className={styles.links}>
                    <div className={styles.balance}>₹{balance.toLocaleString("en-IN")}</div>
                    <Link href="/" className={`${styles.link} ${pathname === "/" ? styles.active : ""}`}>
                        Home
                    </Link>
                    <Link href="/portfolio" className={`${styles.link} ${pathname === "/portfolio" ? styles.active : ""}`}>
                        Portfolio
                    </Link>
                </div>
            </div>
        </nav>
    );
}
