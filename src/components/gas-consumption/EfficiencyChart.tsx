import { Card } from 'antd';
import styles from './EfficiencyChart.module.css';

interface ChartPoint {
    x: number;
    y: number;
    cx: number;
    cy: number;
}

interface EfficiencyChartProps {
    points: ChartPoint[];
    avgKmL: number;
}

export default function EfficiencyChart({ points, avgKmL }: EfficiencyChartProps) {
    // A simplistic path generator for the points to replicate the HTML curve
    const pathD = points.length > 0
        ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `S ${p.cx} ${p.cy}, ${p.x} ${p.y}`).join(' ')
        : '';

    return (
        <Card
            variant="outlined"
            className={styles.card}
        >
            <div className={styles.header}>
                <div>
                    <h4 className={styles.title}>Efficiency Trend</h4>
                    <span className={styles.subtitle}>Last 6 months</span>
                </div>
                <div className={styles.stats}>
                    <h3 className={styles.avgValue}>{avgKmL.toFixed(1)}</h3>
                    <span className={styles.avgLabel}>Avg km/L</span>
                </div>
            </div>

            <div className={styles.chartContainer}>
                <svg width="100%" height="100%" viewBox="0 0 300 120" preserveAspectRatio="none" className={styles.svg}>
                    <defs>
                        <linearGradient id="efficiencyGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="var(--primary-color)" stopOpacity={0.2} />
                            <stop offset="100%" stopColor="var(--primary-color)" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    {pathD && (
                        <>
                            {/* Fill */}
                            <path d={`${pathD} L 300 120 L 0 120 Z`} fill="url(#efficiencyGradient)" />
                            {/* Stroke */}
                            <path d={pathD} fill="none" className={styles.strokePath} strokeWidth="3" strokeLinecap="round" />
                        </>
                    )}
                </svg>
            </div>
        </Card>
    );
}

