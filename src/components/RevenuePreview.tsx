import React from 'react';
import { PhoneAppearance, RevenueData } from '../types';
import { PhoneStatusBar } from './PhoneStatusBar';

interface RevenuePreviewProps {
  data: RevenueData;
  appearance: PhoneAppearance;
}

export const RevenuePreview: React.FC<RevenuePreviewProps> = ({
  data,
  appearance,
}) => {
  const isDark = appearance.theme === 'dark';
  const points = data.sevenDays;
  const maxVal = Math.max(...points.map((p) => p.value), 10);
  const minVal = Math.min(...points.map((p) => p.value), 0);
  const range = Math.max(maxVal - minVal, 1);

  const chartWidth = 310;
  const chartHeight = 140;
  const padX = 20;
  const padTop = 22;
  const padBottom = 24;
  const usableW = chartWidth - padX * 2;
  const usableH = chartHeight - padTop - padBottom;

  const coords = points.map((pt, idx) => {
    const x =
      points.length > 1
        ? padX + (idx / (points.length - 1)) * usableW
        : chartWidth / 2;
    const y = padTop + (1 - (pt.value - minVal) / range) * usableH;
    return { ...pt, x, y };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
          chartHeight - padBottom
        ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(
          chartHeight - padBottom
        ).toFixed(1)} Z`
      : '';

  const isNegative = (str: string) => str.trim().startsWith('-');

  return (
    <div
      className={`font-wechat flex h-[680px] w-[375px] flex-col overflow-hidden ${
        isDark ? 'bg-[#111111] text-white' : 'bg-[#F5F6F8] text-[#111111]'
      }`}
    >
      <PhoneStatusBar
        appearance={appearance}
        bgClassName={isDark ? 'bg-[#1A1A1A]' : 'bg-white'}
      />

      {/* Mini Program Navigation Bar */}
      <div
        className={`relative flex h-11 shrink-0 items-center justify-between px-3.5 ${
          isDark ? 'bg-[#1A1A1A] text-white' : 'bg-white text-[#111111]'
        }`}
      >
        <div className="w-16" />
        <span className="text-[16px] font-medium">流量主服务助手</span>
        {/* WeChat Mini Program Capsule */}
        <div
          className={`flex h-7 items-center gap-2 rounded-full border px-2.5 ${
            isDark
              ? 'border-white/20 bg-black/20 text-white'
              : 'border-black/10 bg-white/80 text-[#111111]'
          }`}
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2.4" />
            <circle cx="19" cy="12" r="2" />
          </svg>
          <div
            className={`h-3.5 w-[1px] ${
              isDark ? 'bg-white/20' : 'bg-black/15'
            }`}
          />
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-3.5 p-3.5">
        {/* App Header Card */}
        <div
          className={`flex items-center justify-between rounded-xl px-4 py-3 ${
            isDark ? 'bg-[#1F1F1F]' : 'bg-white'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#07C160]/15 text-[#07C160]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.5 8 12 11.7 5.5 8 12 4.3z" />
              </svg>
            </div>
            <div>
              <div className="text-[14px] font-semibold">
                {data.appName || '我的小程序'}
              </div>
              <div className="text-[11px] text-[#8C8C8C]">小程序流量主</div>
            </div>
          </div>
          <span className="rounded-full bg-[#07C160]/10 px-2.5 py-1 text-[11px] font-medium text-[#07C160]">
            已开通
          </span>
        </div>

        {/* Core Revenue Metrics */}
        <div
          className={`rounded-xl p-4 ${
            isDark ? 'bg-[#1F1F1F]' : 'bg-white'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-[#8C8C8C]">昨日预估收入 (元)</span>
            <span className="text-[11px] text-[#8C8C8C]">数据已更新</span>
          </div>

          <div className="mt-1.5 text-[32px] font-bold tracking-tight tabular-nums text-[#07C160]">
            ¥{data.yesterdayRevenue || '0.00'}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-black/5 pt-3 dark:border-white/10">
            <div>
              <div className="text-[11px] text-[#8C8C8C]">本月累计</div>
              <div className="mt-0.5 text-[14px] font-semibold tabular-nums">
                ¥{data.monthRevenue || '0.00'}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#8C8C8C]">日环比</div>
              <div
                className={`mt-0.5 text-[14px] font-semibold tabular-nums ${
                  isNegative(data.dayGrowth) ? 'text-[#07C160]' : 'text-[#FA5151]'
                }`}
              >
                {data.dayGrowth || '+0.0%'}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#8C8C8C]">周同比</div>
              <div
                className={`mt-0.5 text-[14px] font-semibold tabular-nums ${
                  isNegative(data.weekGrowth) ? 'text-[#07C160]' : 'text-[#FA5151]'
                }`}
              >
                {data.weekGrowth || '+0.0%'}
              </div>
            </div>
          </div>
        </div>

        {/* 7-Day Trend Chart */}
        <div
          className={`rounded-xl p-4 ${
            isDark ? 'bg-[#1F1F1F]' : 'bg-white'
          }`}
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[13px] font-semibold">近 7 日收入趋势</span>
            <span className="text-[11px] text-[#8C8C8C]">单位：元</span>
          </div>

          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="h-[155px] w-full overflow-visible"
          >
            <defs>
              <linearGradient id="revArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07C160" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#07C160" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid Lines */}
            {[0, 0.5, 1].map((ratio) => {
              const y = padTop + ratio * usableH;
              return (
                <line
                  key={ratio}
                  x1={padX}
                  x2={chartWidth - padX}
                  y1={y}
                  y2={y}
                  stroke={isDark ? '#333333' : '#EFEFEF'}
                  strokeDasharray="3 3"
                />
              );
            })}

            {/* Area & Line */}
            {areaPath && <path d={areaPath} fill="url(#revArea)" />}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="#07C160"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Data Dots + Labels */}
            {coords.map((c) => (
              <g key={c.date}>
                <circle
                  cx={c.x}
                  cy={c.y}
                  r="3.5"
                  fill="#FFFFFF"
                  stroke="#07C160"
                  strokeWidth="2"
                />
                <text
                  x={c.x}
                  y={c.y - 8}
                  textAnchor="middle"
                  fontSize="9.5"
                  fill={isDark ? '#CCCCCC' : '#555555'}
                >
                  {c.value}
                </text>
                <text
                  x={c.x}
                  y={chartHeight - 6}
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="#999999"
                >
                  {c.date}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Footnote */}
        <div className="pt-1 text-center text-[11px] text-[#999999]">
          腾讯广告 · 微信流量主数据概览
        </div>
      </div>

      {/* Home Indicator */}
      {appearance.os === 'ios' && (
        <div className="pb-2 flex justify-center">
          <div
            className={`h-[4px] w-[132px] rounded-full ${
              isDark ? 'bg-white/75' : 'bg-black/80'
            }`}
          />
        </div>
      )}
    </div>
  );
};
