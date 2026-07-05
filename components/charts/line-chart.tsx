"use client";

const COLORS = ["#ffffff", "#22c55e", "#ef4444", "#3b82f6", "#eab308"];

type Point = { x: number; y: number };

type ChartProps = {
  data: Point[];
  width?: number;
  height?: number;
  colorIndex?: number;
};

export function LineChart({ data, width = 600, height = 220, colorIndex = 0 }: ChartProps) {
  if (!data.length) return null;

  const xs = data.map((d) => d.x);
  const ys = data.map((d) => d.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const rangeX = maxX - minX || 1;
  const rangeY = maxY - minY || 1;

  const points = data
    .map((d) => {
      const x = ((d.x - minX) / rangeX) * width;
      const y = height - ((d.y - minY) / rangeY) * height;
      return `${x},${y}`;
    })
    .join(" ");

  const color = COLORS[colorIndex] || COLORS[0];

  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-3">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          points={points}
        />
      </svg>
    </div>
  );
}
