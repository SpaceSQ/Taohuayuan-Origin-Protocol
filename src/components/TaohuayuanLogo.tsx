import { useId } from "react";

const PINK = "#ff5e7e";
const CYAN = "#3ad4f2";
const LINE = "#2ec8e6";

const EDGES = [
    "M78 303 L199 164 L374 93 L512 40 L650 93 L825 164 L946 303",
    "M512 40 L512 147",
    "M374 93 L425 181 L512 147 L599 181 L650 93",
    "M199 164 L303 233 L425 181",
    "M825 164 L721 233 L599 181",
];

type Node = { x: number; y: number; r: number; fill: string; glow: "white" | "pink" | "cyan" };

const NODES: Node[] = [
    { x: 78, y: 303, r: 8.5, fill: PINK, glow: "pink" },
    { x: 946, y: 303, r: 8.5, fill: PINK, glow: "pink" },
    { x: 199, y: 164, r: 10, fill: PINK, glow: "pink" },
    { x: 825, y: 164, r: 10, fill: PINK, glow: "pink" },
    { x: 374, y: 93, r: 11, fill: PINK, glow: "pink" },
    { x: 650, y: 93, r: 11, fill: PINK, glow: "pink" },
    { x: 303, y: 233, r: 6.5, fill: CYAN, glow: "cyan" },
    { x: 721, y: 233, r: 6.5, fill: CYAN, glow: "cyan" },
    { x: 425, y: 181, r: 6.5, fill: CYAN, glow: "cyan" },
    { x: 599, y: 181, r: 6.5, fill: CYAN, glow: "cyan" },
    { x: 512, y: 147, r: 8, fill: CYAN, glow: "cyan" },
    { x: 164, y: 398, r: 4.6, fill: CYAN, glow: "cyan" },
    { x: 860, y: 398, r: 4.6, fill: CYAN, glow: "cyan" },
    { x: 512, y: 40, r: 13, fill: "#ffffff", glow: "white" },
];

export default function TaohuayuanLogo({ className }: { className?: string }) {
    const uid = useId().replace(/:/g, "");
    const lineGlow = `${uid}-line`;
    const whiteGlow = `${uid}-white`;
    const pinkGlow = `${uid}-pink`;
    const cyanGlow = `${uid}-cyan`;
    const wordGlow = `${uid}-word`;

    return (
        <svg
            className={className}
            viewBox="0 0 1024 548"
            role="img"
            aria-label="TAOHUAYUAN 桃花源世界模型"
            xmlns="http://www.w3.org/2000/svg"
        >
            <title>TAOHUAYUAN 桃花源世界模型</title>
            <defs>
                <filter id={lineGlow} x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="1.6" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <filter id={whiteGlow} x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="3.2" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <filter id={pinkGlow} x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="2.8" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <filter id={cyanGlow} x="-90%" y="-90%" width="280%" height="280%">
                    <feGaussianBlur stdDeviation="2.4" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <filter id={wordGlow} x="-12%" y="-35%" width="124%" height="170%">
                    <feGaussianBlur stdDeviation="2.2" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            <g fill="none" stroke={LINE} strokeWidth="2.35" strokeLinecap="round" strokeLinejoin="round" filter={`url(#${lineGlow})`}>
                {EDGES.map((d) => (
                    <path key={d} d={d} />
                ))}
            </g>

            {NODES.map((node) => (
                <circle
                    key={`${node.x}-${node.y}`}
                    cx={node.x}
                    cy={node.y}
                    r={node.r}
                    fill={node.fill}
                    filter={`url(#${node.glow === "white" ? whiteGlow : node.glow === "pink" ? pinkGlow : cyanGlow})`}
                />
            ))}

            <text
                x="512"
                y="422"
                textAnchor="middle"
                fill={PINK}
                filter={`url(#${wordGlow})`}
                style={{
                    fontFamily: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
                    fontWeight: 700,
                    fontSize: 58,
                    letterSpacing: "10px",
                }}
            >
                TAOHUAYUAN
            </text>
            <text
                x="512"
                y="502"
                textAnchor="middle"
                fill="#f7f8fb"
                style={{
                    fontFamily: '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif',
                    fontWeight: 400,
                    fontSize: 38,
                    letterSpacing: "30px",
                }}
            >
                桃花源世界模型
            </text>
        </svg>
    );
}
