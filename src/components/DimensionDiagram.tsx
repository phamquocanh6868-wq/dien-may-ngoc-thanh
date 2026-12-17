'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  RotateCcw,
  Ruler,
  Scale,
  XCircle,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import type { DiagramType, Product } from '@/types/catalog';
import { evaluateSpaceFit, formatDimensionValue } from '@/utils/formatters';

interface DimensionDiagramProps {
  product: Product;
}

function ApplianceSilhouette({
  type,
  view,
}: {
  type: DiagramType;
  view: 'front' | 'side';
}) {
  if (view === 'front') {
    switch (type) {
      case 'tv':
        return (
          <g>
            <rect
              x="58"
              y="62"
              width="144"
              height="84"
              rx="4"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2.5"
            />
            <rect
              x="64"
              y="68"
              width="132"
              height="70"
              rx="2"
              fill="#EFF6FF"
              stroke="#60A5FA"
              strokeWidth="1.2"
            />
            <line
              x1="92"
              y1="146"
              x2="80"
              y2="164"
              stroke="#0A4DA2"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="168"
              y1="146"
              x2="180"
              y2="164"
              stroke="#0A4DA2"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        );
      case 'fridge':
        return (
          <g>
            <rect
              x="82"
              y="44"
              width="96"
              height="122"
              rx="4"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2.5"
            />
            <line
              x1="130"
              y1="44"
              x2="130"
              y2="166"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <line
              x1="82"
              y1="102"
              x2="178"
              y2="102"
              stroke="#0A4DA2"
              strokeWidth="2"
            />
            <line
              x1="122"
              y1="72"
              x2="122"
              y2="92"
              stroke="#0A4DA2"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="138"
              y1="72"
              x2="138"
              y2="92"
              stroke="#0A4DA2"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        );
      case 'washer':
        return (
          <g>
            <rect
              x="84"
              y="56"
              width="92"
              height="110"
              rx="4"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2.5"
            />
            <line
              x1="84"
              y1="76"
              x2="176"
              y2="76"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <circle
              cx="130"
              cy="120"
              r="28"
              fill="#EFF6FF"
              stroke="#0A4DA2"
              strokeWidth="2"
            />
            <circle
              cx="130"
              cy="120"
              r="18"
              fill="#FFFFFF"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <circle cx="156" cy="66" r="4" fill="#0A4DA2" />
          </g>
        );
      case 'washer-top':
        return (
          <g>
            <path
              d="M88 58 L88 38 Q130 34 172 38"
              fill="none"
              stroke="#0284C7"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <rect
              x="88"
              y="58"
              width="84"
              height="108"
              rx="4"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2.5"
            />
            <rect
              x="94"
              y="52"
              width="72"
              height="8"
              rx="2"
              fill="#EFF6FF"
              stroke="#0A4DA2"
              strokeWidth="1.8"
            />
            <rect
              x="104"
              y="76"
              width="52"
              height="36"
              rx="4"
              fill="#EFF6FF"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
          </g>
        );
      case 'ac':
        return (
          <g>
            <rect
              x="56"
              y="74"
              width="148"
              height="48"
              rx="8"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2.5"
            />
            <line
              x1="68"
              y1="110"
              x2="192"
              y2="110"
              stroke="#60A5FA"
              strokeWidth="2"
            />
            <line
              x1="76"
              y1="122"
              x2="70"
              y2="146"
              stroke="#0284C7"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <line
              x1="130"
              y1="122"
              x2="130"
              y2="148"
              stroke="#0284C7"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <line
              x1="184"
              y1="122"
              x2="190"
              y2="146"
              stroke="#0284C7"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          </g>
        );
      case 'purifier':
        return (
          <g>
            <path
              d="M126 56 L126 42 Q126 34 134 34 Q142 34 142 42"
              fill="none"
              stroke="#0A4DA2"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <rect
              x="100"
              y="56"
              width="60"
              height="110"
              rx="4"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2.5"
            />
            <rect
              x="112"
              y="72"
              width="36"
              height="38"
              rx="3"
              fill="#EFF6FF"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <circle cx="130" cy="88" r="4" fill="#0284C7" />
          </g>
        );
      case 'purifier-desktop':
        return (
          <g>
            <path
              d="M142 94 L142 74 Q142 66 150 66 Q158 66 158 74"
              fill="none"
              stroke="#0A4DA2"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <rect
              x="92"
              y="94"
              width="76"
              height="68"
              rx="8"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2.5"
            />
            <rect
              x="102"
              y="104"
              width="28"
              height="42"
              rx="4"
              fill="#EFF6FF"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <line
              x1="64"
              y1="164"
              x2="196"
              y2="164"
              stroke="#94A3B8"
              strokeWidth="2"
            />
          </g>
        );
      case 'purifier-undersink':
        return (
          <g>
            <rect
              x="70"
              y="64"
              width="72"
              height="16"
              rx="4"
              fill="#EFF6FF"
              stroke="#0A4DA2"
              strokeWidth="2"
            />
            <rect
              x="72"
              y="84"
              width="18"
              height="78"
              rx="3"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2"
            />
            <rect
              x="96"
              y="84"
              width="18"
              height="78"
              rx="3"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2"
            />
            <rect
              x="120"
              y="84"
              width="18"
              height="78"
              rx="3"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2"
            />
            <rect
              x="152"
              y="94"
              width="38"
              height="68"
              rx="14"
              fill="#EFF6FF"
              stroke="#0284C7"
              strokeWidth="2.2"
            />
            <line
              x1="171"
              y1="94"
              x2="171"
              y2="84"
              stroke="#0284C7"
              strokeWidth="2.5"
            />
          </g>
        );
      case 'filter-kit':
        return (
          <g>
            <rect
              x="72"
              y="68"
              width="116"
              height="94"
              rx="6"
              fill="#EFF6FF"
              stroke="#0A4DA2"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            {[82, 99, 116, 133, 150, 167].map((cx) => (
              <rect
                key={cx}
                x={cx}
                y="80"
                width="12"
                height="72"
                rx="3"
                fill="#FFFFFF"
                stroke="#0A4DA2"
                strokeWidth="1.8"
              />
            ))}
          </g>
        );
      case 'cooktop':
        return (
          <g>
            <path
              d="M84 56 L176 56 L194 76 L66 76 Z"
              fill="#EFF6FF"
              stroke="#0284C7"
              strokeWidth="2"
            />
            <rect
              x="114"
              y="38"
              width="32"
              height="18"
              fill="#FFFFFF"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <line
              x1="130"
              y1="78"
              x2="130"
              y2="134"
              stroke="#0284C7"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <rect
              x="64"
              y="136"
              width="132"
              height="24"
              rx="3"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2.5"
            />
            <line
              x1="84"
              y1="142"
              x2="114"
              y2="142"
              stroke="#60A5FA"
              strokeWidth="2.5"
            />
            <line
              x1="146"
              y1="142"
              x2="176"
              y2="142"
              stroke="#60A5FA"
              strokeWidth="2.5"
            />
          </g>
        );
      case 'massage':
        return (
          <g>
            <rect
              x="82"
              y="48"
              width="96"
              height="118"
              rx="18"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2.5"
            />
            <rect
              x="98"
              y="56"
              width="64"
              height="68"
              rx="10"
              fill="#EFF6FF"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <rect
              x="94"
              y="128"
              width="32"
              height="34"
              rx="4"
              fill="#EFF6FF"
              stroke="#0A4DA2"
              strokeWidth="1.8"
            />
            <rect
              x="134"
              y="128"
              width="32"
              height="34"
              rx="4"
              fill="#EFF6FF"
              stroke="#0A4DA2"
              strokeWidth="1.8"
            />
          </g>
        );
      default:
        return (
          <g>
            <rect
              x="86"
              y="66"
              width="88"
              height="96"
              rx="10"
              fill="#FFFFFF"
              stroke="#0A4DA2"
              strokeWidth="2.5"
            />
            <rect
              x="102"
              y="82"
              width="56"
              height="34"
              rx="4"
              fill="#EFF6FF"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <circle cx="130" cy="138" r="8" fill="#0A4DA2" />
          </g>
        );
    }
  }

  // Side View silhouettes
  if (type === 'tv') {
    return (
      <g>
        <rect
          x="122"
          y="62"
          width="12"
          height="84"
          rx="2"
          fill="#FFFFFF"
          stroke="#0A4DA2"
          strokeWidth="2.5"
        />
        <path
          d="M112 164 L128 144 L144 164 Z"
          fill="#EFF6FF"
          stroke="#0A4DA2"
          strokeWidth="2"
        />
      </g>
    );
  }

  if (type === 'massage') {
    return (
      <g>
        <path
          d="M74 156 L96 58 Q106 48 120 56 L142 114 L184 128 L178 164 L74 164 Z"
          fill="#FFFFFF"
          stroke="#0A4DA2"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M98 70 L114 118 L156 130"
          fill="none"
          stroke="#60A5FA"
          strokeWidth="2"
        />
      </g>
    );
  }

  if (type === 'ac') {
    return (
      <g>
        <rect
          x="104"
          y="74"
          width="46"
          height="48"
          rx="6"
          fill="#FFFFFF"
          stroke="#0A4DA2"
          strokeWidth="2.5"
        />
        <line
          x1="104"
          y1="56"
          x2="104"
          y2="144"
          stroke="#94A3B8"
          strokeWidth="2"
        />
      </g>
    );
  }

  if (type === 'washer-top') {
    return (
      <g>
        <path
          d="M90 58 L90 36 Q130 34 166 44"
          fill="none"
          stroke="#0284C7"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        <rect
          x="88"
          y="58"
          width="84"
          height="108"
          rx="4"
          fill="#FFFFFF"
          stroke="#0A4DA2"
          strokeWidth="2.5"
        />
        <line
          x1="82"
          y1="42"
          x2="82"
          y2="168"
          stroke="#94A3B8"
          strokeWidth="1.8"
        />
      </g>
    );
  }

  if (type === 'purifier-desktop') {
    return (
      <g>
        <rect
          x="90"
          y="94"
          width="84"
          height="68"
          rx="8"
          fill="#FFFFFF"
          stroke="#0A4DA2"
          strokeWidth="2.5"
        />
        <path
          d="M150 94 L150 74 Q150 66 158 66"
          fill="none"
          stroke="#0A4DA2"
          strokeWidth="2.2"
        />
        <line
          x1="80"
          y1="164"
          x2="186"
          y2="164"
          stroke="#94A3B8"
          strokeWidth="2"
        />
      </g>
    );
  }

  if (type === 'purifier-undersink') {
    return (
      <g>
        <rect
          x="96"
          y="78"
          width="68"
          height="84"
          rx="6"
          fill="#FFFFFF"
          stroke="#0A4DA2"
          strokeWidth="2.5"
        />
        <rect
          x="108"
          y="92"
          width="44"
          height="58"
          rx="10"
          fill="#EFF6FF"
          stroke="#0284C7"
          strokeWidth="1.6"
        />
        <line
          x1="84"
          y1="62"
          x2="84"
          y2="166"
          stroke="#94A3B8"
          strokeWidth="1.8"
        />
      </g>
    );
  }

  return (
    <g>
      <rect
        x="88"
        y="52"
        width="84"
        height="114"
        rx="4"
        fill="#FFFFFF"
        stroke="#0A4DA2"
        strokeWidth="2.5"
      />
      <line
        x1="100"
        y1="66"
        x2="160"
        y2="66"
        stroke="#60A5FA"
        strokeWidth="1.5"
      />
      <line
        x1="82"
        y1="42"
        x2="82"
        y2="168"
        stroke="#94A3B8"
        strokeWidth="1.8"
      />
    </g>
  );
}

export function DimensionDiagram({ product }: DimensionDiagramProps) {
  const [unit, setUnit] = useState<'cm' | 'mm'>('cm');
  const { dimensionsCm, clearanceCm } = product;

  const defaultAvailWidth = Math.ceil(dimensionsCm.width + clearanceCm.sides * 2 + 10);
  const defaultAvailHeight = Math.ceil(dimensionsCm.height + clearanceCm.top + 10);
  const defaultAvailDepth = Math.ceil(dimensionsCm.depth + clearanceCm.back + 10);

  const [availWidth, setAvailWidth] = useState<number>(defaultAvailWidth);
  const [availHeight, setAvailHeight] = useState<number>(defaultAvailHeight);
  const [availDepth, setAvailDepth] = useState<number>(defaultAvailDepth);

  const fitResult = evaluateSpaceFit(dimensionsCm, clearanceCm, {
    width: availWidth,
    height: availHeight,
    depth: availDepth,
  });

  return (
    <section className="bg-white rounded-3xl border border-blue-200 shadow-sm p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-blue-100">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0A4DA2]">
            <Ruler className="w-4 h-4" />
            <span>Bản vẽ thông số & Sơ đồ kích thước kỹ thuật</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
            Kích thước lắp đặt — {product.name}
          </h2>
          {product.dimensionNote && (
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>{product.dimensionNote}</span>
            </p>
          )}
        </div>

        <div className="inline-flex items-center p-1 rounded-xl bg-blue-50 border border-blue-200 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setUnit('cm')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
              unit === 'cm'
                ? 'bg-[#0A4DA2] text-white shadow-xs'
                : 'text-slate-700 hover:text-[#0A4DA2]'
            }`}
          >
            Đơn vị cm
          </button>
          <button
            type="button"
            onClick={() => setUnit('mm')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
              unit === 'mm'
                ? 'bg-[#0A4DA2] text-white shadow-xs'
                : 'text-slate-700 hover:text-[#0A4DA2]'
            }`}
          >
            Đơn vị mm
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">
        {/* Front View Blueprint */}
        <ScrollReveal
          direction="left"
          showSplitBar
          className="rounded-2xl border border-blue-200 bg-[#EFF6FF]/60 p-4"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0A4DA2] mb-2">
            <span>1. Mặt chính diện (Rộng × Cao)</span>
            <span className="px-2 py-0.5 rounded bg-white border border-blue-200 tabular-nums shrink-0 whitespace-nowrap">
              {formatDimensionValue(dimensionsCm.width, unit)} ×{' '}
              {formatDimensionValue(dimensionsCm.height, unit)}
            </span>
          </div>

          <svg
            viewBox="0 0 260 205"
            className="w-full max-w-md mx-auto h-auto select-none"
            role="img"
            aria-label={`Sơ đồ mặt trước ${product.name}`}
          >
            <defs>
              <pattern
                id="blueprint-grid-front"
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 16 0 L 0 0 0 16"
                  fill="none"
                  stroke="#DBEAFE"
                  strokeWidth="0.8"
                />
              </pattern>
            </defs>
            <rect width="260" height="205" rx="10" fill="url(#blueprint-grid-front)" />

            <rect
              x="44"
              y="28"
              width="172"
              height="142"
              rx="6"
              fill="none"
              stroke="#0284C7"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <text
              x="130"
              y="22"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#0284C7"
            >
              Khoảng thoáng trên: +{formatDimensionValue(clearanceCm.top, unit)} | 2 bên: +{formatDimensionValue(clearanceCm.sides, unit)}
            </text>

            <ApplianceSilhouette type={product.diagramType} view="front" />

            <line
              x1="58"
              y1="184"
              x2="202"
              y2="184"
              stroke="#0A4DA2"
              strokeWidth="1.6"
            />
            <line x1="58" y1="178" x2="58" y2="190" stroke="#0A4DA2" strokeWidth="1.6" />
            <line x1="202" y1="178" x2="202" y2="190" stroke="#0A4DA2" strokeWidth="1.6" />
            <rect x="95" y="175" width="70" height="17" rx="4" fill="#0A4DA2" />
            <text
              x="130"
              y="187"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="#FFFFFF"
            >
              R: {formatDimensionValue(dimensionsCm.width, unit)}
            </text>

            <line
              x1="28"
              y1="46"
              x2="28"
              y2="166"
              stroke="#0A4DA2"
              strokeWidth="1.6"
            />
            <line x1="22" y1="46" x2="34" y2="46" stroke="#0A4DA2" strokeWidth="1.6" />
            <line x1="22" y1="166" x2="34" y2="166" stroke="#0A4DA2" strokeWidth="1.6" />
            <rect x="2" y="96" width="56" height="18" rx="4" fill="#0A4DA2" />
            <text
              x="30"
              y="108"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#FFFFFF"
            >
              C: {formatDimensionValue(dimensionsCm.height, unit)}
            </text>
          </svg>
        </ScrollReveal>

        {/* Side View Blueprint */}
        <ScrollReveal
          direction="right"
          delayMs={80}
          showSplitBar
          className="rounded-2xl border border-blue-200 bg-[#EFF6FF]/60 p-4"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0A4DA2] mb-2">
            <span>2. Mặt hông / Chiều sâu (Sâu × Cao)</span>
            <span className="px-2 py-0.5 rounded bg-white border border-blue-200 tabular-nums shrink-0 whitespace-nowrap">
              {formatDimensionValue(dimensionsCm.depth, unit)} ×{' '}
              {formatDimensionValue(dimensionsCm.height, unit)}
            </span>
          </div>

          <svg
            viewBox="0 0 260 205"
            className="w-full max-w-md mx-auto h-auto select-none"
            role="img"
            aria-label={`Sơ đồ mặt hông ${product.name}`}
          >
            <defs>
              <pattern
                id="blueprint-grid-side"
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 16 0 L 0 0 0 16"
                  fill="none"
                  stroke="#DBEAFE"
                  strokeWidth="0.8"
                />
              </pattern>
            </defs>
            <rect width="260" height="205" rx="10" fill="url(#blueprint-grid-side)" />

            <rect
              x="68"
              y="28"
              width="124"
              height="142"
              rx="6"
              fill="none"
              stroke="#0284C7"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <text
              x="130"
              y="22"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#0284C7"
            >
              Khoảng hở sau tường khuyến nghị: +{formatDimensionValue(clearanceCm.back, unit)}
            </text>

            <ApplianceSilhouette type={product.diagramType} view="side" />

            <line
              x1="84"
              y1="184"
              x2="176"
              y2="184"
              stroke="#0A4DA2"
              strokeWidth="1.6"
            />
            <line x1="84" y1="178" x2="84" y2="190" stroke="#0A4DA2" strokeWidth="1.6" />
            <line x1="176" y1="178" x2="176" y2="190" stroke="#0A4DA2" strokeWidth="1.6" />
            <rect x="95" y="175" width="70" height="17" rx="4" fill="#0A4DA2" />
            <text
              x="130"
              y="187"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="#FFFFFF"
            >
              S: {formatDimensionValue(dimensionsCm.depth, unit)}
            </text>

            <line
              x1="224"
              y1="46"
              x2="224"
              y2="166"
              stroke="#0A4DA2"
              strokeWidth="1.6"
            />
            <line x1="218" y1="46" x2="230" y2="46" stroke="#0A4DA2" strokeWidth="1.6" />
            <line x1="218" y1="166" x2="230" y2="166" stroke="#0A4DA2" strokeWidth="1.6" />
            <rect x="196" y="96" width="56" height="18" rx="4" fill="#0A4DA2" />
            <text
              x="224"
              y="108"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#FFFFFF"
            >
              C: {formatDimensionValue(dimensionsCm.height, unit)}
            </text>
          </svg>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
        <ScrollReveal
          direction="left"
          showSplitBar
          className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100"
        >
          <div className="text-[11px] font-bold uppercase text-slate-500">
            Chiều rộng (Ngang)
          </div>
          <div className="text-lg font-extrabold text-[#0A4DA2] tabular-nums mt-0.5">
            {formatDimensionValue(dimensionsCm.width, unit)}
          </div>
          <div className="text-[11px] text-slate-600 mt-0.5">
            Hở 2 bên: +{formatDimensionValue(clearanceCm.sides, unit)}/bên
          </div>
        </ScrollReveal>

        <ScrollReveal
          direction="right"
          delayMs={60}
          showSplitBar
          className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100"
        >
          <div className="text-[11px] font-bold uppercase text-slate-500">
            Chiều cao
          </div>
          <div className="text-lg font-extrabold text-[#0A4DA2] tabular-nums mt-0.5">
            {formatDimensionValue(dimensionsCm.height, unit)}
          </div>
          <div className="text-[11px] text-slate-600 mt-0.5">
            Thoáng trên: +{formatDimensionValue(clearanceCm.top, unit)}
          </div>
        </ScrollReveal>

        <ScrollReveal
          direction="left"
          delayMs={90}
          showSplitBar
          className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100"
        >
          <div className="text-[11px] font-bold uppercase text-slate-500">
            Chiều sâu (Dày)
          </div>
          <div className="text-lg font-extrabold text-[#0A4DA2] tabular-nums mt-0.5">
            {formatDimensionValue(dimensionsCm.depth, unit)}
          </div>
          <div className="text-[11px] text-slate-600 mt-0.5">
            Hở sau tường: +{formatDimensionValue(clearanceCm.back, unit)}
          </div>
        </ScrollReveal>

        <ScrollReveal
          direction="right"
          delayMs={120}
          showSplitBar
          className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100"
        >
          <div className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1">
            <Scale className="w-3.5 h-3.5 text-[#0A4DA2]" />
            <span>Trọng lượng ước tính</span>
          </div>
          <div className="text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
            {product.weightKg} kg
          </div>
          <div className="text-[11px] text-slate-600 mt-0.5">
            Tổng rộng chuẩn:{' '}
            {formatDimensionValue(fitResult.requiredWithClearance.width, unit)}
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal
        direction="center"
        showSplitBar
        className="mt-6 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-blue-100"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              Kiểm tra máy có vừa vị trí lắp đặt nhà bạn không?
            </h3>
            <p className="text-xs text-slate-600">
              Nhập kích thước hốc tủ / khoảng tường trống (theo đơn vị cm) để
              kiểm tra tự động:
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setAvailWidth(defaultAvailWidth);
              setAvailHeight(defaultAvailHeight);
              setAvailDepth(defaultAvailDepth);
            }}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0A4DA2] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Mức gợi ý chuẩn</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block bg-white p-3 rounded-xl border border-blue-100">
            <span className="text-[11px] font-bold text-slate-500 uppercase">
              Rộng chỗ đặt (cm)
            </span>
            <input
              type="number"
              min={1}
              max={500}
              value={availWidth}
              onChange={(e) => setAvailWidth(Math.max(1, Number(e.target.value)))}
              aria-label="Chiều rộng vị trí đặt máy"
              className="mt-1 w-full text-base font-extrabold text-slate-900 tabular-nums focus:outline-none"
            />
          </label>

          <label className="block bg-white p-3 rounded-xl border border-blue-100">
            <span className="text-[11px] font-bold text-slate-500 uppercase">
              Cao chỗ đặt (cm)
            </span>
            <input
              type="number"
              min={1}
              max={500}
              value={availHeight}
              onChange={(e) => setAvailHeight(Math.max(1, Number(e.target.value)))}
              aria-label="Chiều cao vị trí đặt máy"
              className="mt-1 w-full text-base font-extrabold text-slate-900 tabular-nums focus:outline-none"
            />
          </label>

          <label className="block bg-white p-3 rounded-xl border border-blue-100">
            <span className="text-[11px] font-bold text-slate-500 uppercase">
              Sâu chỗ đặt (cm)
            </span>
            <input
              type="number"
              min={1}
              max={500}
              value={availDepth}
              onChange={(e) => setAvailDepth(Math.max(1, Number(e.target.value)))}
              aria-label="Chiều sâu vị trí đặt máy"
              className="mt-1 w-full text-base font-extrabold text-slate-900 tabular-nums focus:outline-none"
            />
          </label>
        </div>

        <div
          className={`mt-4 p-3.5 rounded-xl border flex items-start gap-3 ${
            fitResult.status === 'fit'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : fitResult.status === 'tight'
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {fitResult.status === 'fit' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : fitResult.status === 'tight' ? (
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          )}
          <div className="text-xs sm:text-sm space-y-1">
            <div className="font-extrabold">
              {fitResult.status === 'fit' &&
                'Đặt vừa vặn chuẩn kỹ thuật! Đủ cả kích thước thân máy lẫn khe tản nhiệt.'}
              {fitResult.status === 'tight' &&
                'Vừa thân máy nhưng hơi khít khoảng hở tản nhiệt / lắp đặt:'}
              {fitResult.status === 'no-fit' &&
                'Không vừa vị trí hiện tại — vui lòng chọn model nhỏ gọn hơn hoặc đo lại:'}
            </div>
            {fitResult.issues.length > 0 && (
              <ul className="list-disc pl-4 space-y-0.5 text-xs">
                {fitResult.issues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
