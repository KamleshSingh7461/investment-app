import styles from "./Chart.module.css";

interface ChartProps {
    color?: string;
    data: number[];
}

export default function Chart({ color = "#4caf50", data }: ChartProps) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;

    // Create SVG path
    const points = data.map((val, index) => {
        const x = (index / (data.length - 1)) * 100;
        const y = 100 - ((val - min) / range) * 100;
        return `${x},${y}`;
    }).join(" ");

    return (
        <div className={styles.container}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.svg}>
                <polyline
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    points={points}
                    vectorEffect="non-scaling-stroke"
                />
                <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity="0.2" />
                    <stop offset="100%" stopColor={color} stopOpacity="0" />
                </linearGradient>
                <polygon
                    fill="url(#gradient)"
                    points={`0,100 ${points} 100,100`}
                />
            </svg>
        </div>
    );
}
