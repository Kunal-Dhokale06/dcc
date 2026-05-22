'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ChartProps {
  type: 'line' | 'bar';
  data: { label: string; value: number }[];
  yMax?: number;
  yPrefix?: string;
  ySuffix?: string;
}

export function Chart({ type, data, yMax = 100, yPrefix = '', ySuffix = '' }: ChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const width = 500;
  const height = 280;
  const paddingX = 40;
  const paddingY = 30;

  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  // Grid lines
  const gridLines = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="w-full bg-slate-50 dark:bg-navy-950/40 p-4 sm:p-6 rounded-2xl border border-navy-100 dark:border-navy-900/60 shadow-inner">
      <div className="relative w-full h-[280px]">
        <svg 
          viewBox={`0 0 ${width} ${height}`} 
          className="w-full h-full text-navy-200 dark:text-navy-800"
        >
          {/* Horizontal Grid lines */}
          {gridLines.map((ratio, i) => {
            const y = paddingY + chartHeight * (1 - ratio);
            const value = Math.round(yMax * ratio);
            return (
              <g key={i} className="opacity-40 dark:opacity-20">
                <line 
                  x1={paddingX} 
                  y1={y} 
                  x2={width - paddingX} 
                  y2={y} 
                  stroke="currentColor" 
                  strokeWidth="1" 
                  strokeDasharray="4 4"
                />
                <text 
                  x={paddingX - 10} 
                  y={y + 4} 
                  textAnchor="end" 
                  className="fill-navy-500 dark:fill-navy-400 text-[10px] font-medium"
                >
                  {yPrefix}{value}{ySuffix}
                </text>
              </g>
            );
          })}

          {/* Bar Chart Type */}
          {type === 'bar' && data.map((d, index) => {
            const x = paddingX + (index * (chartWidth / data.length)) + (chartWidth / data.length) * 0.15;
            const barWidth = (chartWidth / data.length) * 0.7;
            const barHeight = (d.value / yMax) * chartHeight;
            const y = paddingY + chartHeight - barHeight;

            return (
              <g key={index}>
                {/* Background column area for easier hovering */}
                <rect
                  x={paddingX + index * (chartWidth / data.length)}
                  y={paddingY}
                  width={chartWidth / data.length}
                  height={chartHeight}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                />
                {/* Visual Bar */}
                <motion.rect
                  initial={{ height: 0, y: paddingY + chartHeight }}
                  animate={{ height: barHeight, y: y }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                  x={x}
                  width={barWidth}
                  rx="6"
                  className="fill-chemgreen-500 hover:fill-chemgreen-400 cursor-pointer shadow-lg"
                  style={{ transformOrigin: 'bottom' }}
                />
                {/* Hover value indicator */}
                {hoveredIndex === index && (
                  <text
                    x={x + barWidth / 2}
                    y={y - 8}
                    textAnchor="middle"
                    className="fill-chemgreen-500 font-bold text-xs"
                  >
                    {yPrefix}{d.value}{ySuffix}
                  </text>
                )}
                {/* Label */}
                <text
                  x={x + barWidth / 2}
                  y={height - 8}
                  textAnchor="middle"
                  className="fill-navy-600 dark:fill-navy-400 text-[11px] font-semibold"
                >
                  {d.label}
                </text>
              </g>
            );
          })}

          {/* Line Chart Type */}
          {type === 'line' && (() => {
            const points = data.map((d, index) => {
              const x = paddingX + (index * (chartWidth / (data.length - 1)));
              const y = paddingY + chartHeight - (d.value / yMax) * chartHeight;
              return { x, y, label: d.label, value: d.value };
            });

            // SVG Path calculations
            const pathData = points
              .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
              .join(' ');

            // Area under the path
            const areaPathData = points.length > 0 
              ? `${pathData} L ${points[points.length - 1].x} ${paddingY + chartHeight} L ${points[0].x} ${paddingY + chartHeight} Z`
              : '';

            return (
              <g>
                {/* Area Gradient fill */}
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Shaded Area */}
                {areaPathData && (
                  <motion.path
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    d={areaPathData}
                    fill="url(#chartGradient)"
                  />
                )}

                {/* Line Path */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                  d={pathData}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Dots and Labels */}
                {points.map((p, index) => (
                  <g key={index}>
                    {/* Hover detection area */}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="16"
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    />
                    {/* Dot */}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={hoveredIndex === index ? '7' : '4.5'}
                      className="fill-white stroke-chemgreen-500 stroke-[3] transition-all cursor-pointer"
                    />
                    {/* Hover tooltip text */}
                    {hoveredIndex === index && (
                      <g>
                        <rect
                          x={p.x - 30}
                          y={p.y - 32}
                          width="60"
                          height="20"
                          rx="4"
                          className="fill-navy-900 stroke-navy-800"
                        />
                        <text
                          x={p.x}
                          y={p.y - 18}
                          textAnchor="middle"
                          className="fill-white font-bold text-[10px]"
                        >
                          {yPrefix}{p.value}{ySuffix}
                        </text>
                      </g>
                    )}
                    {/* X-axis Label */}
                    <text
                      x={p.x}
                      y={height - 8}
                      textAnchor="middle"
                      className="fill-navy-600 dark:fill-navy-400 text-[10px] font-semibold"
                    >
                      {p.label}
                    </text>
                  </g>
                ))}
              </g>
            );
          })()}
        </svg>
      </div>
    </div>
  );
}
