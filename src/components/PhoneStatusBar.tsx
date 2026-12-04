import React from 'react';
import { PhoneAppearance } from '../types';

interface PhoneStatusBarProps {
  appearance: PhoneAppearance;
  bgClassName?: string;
}

export const PhoneStatusBar: React.FC<PhoneStatusBarProps> = ({
  appearance,
  bgClassName,
}) => {
  const isDark = appearance.theme === 'dark';
  const textColor = isDark ? 'text-white' : 'text-[#111111]';
  const mutedBarColor = isDark ? 'bg-white/30' : 'bg-black/20';
  const activeBarColor = isDark ? 'bg-white' : 'bg-[#111111]';
  const batteryFillColor =
    appearance.charging
      ? 'bg-[#34C759]'
      : appearance.battery <= 20
      ? 'bg-[#FF3B30]'
      : isDark
      ? 'bg-white'
      : 'bg-[#111111]';

  const fillWidth = Math.max(4, Math.min(100, appearance.battery));

  return (
    <div
      className={`flex h-11 w-full select-none items-center justify-between px-5 text-[13px] font-semibold tracking-tight ${textColor} ${
        bgClassName ?? (isDark ? 'bg-[#111111]' : 'bg-[#EDEDED]')
      }`}
    >
      {/* Left: Time */}
      <div className="flex items-center gap-1.5">
        <span className="tabular-nums">{appearance.time || '22:53'}</span>
        {appearance.os === 'android' && (
          <span className="text-[10px] font-normal opacity-75">微信</span>
        )}
      </div>

      {/* Right: Signal + Network + Battery */}
      <div className="flex items-center gap-1.5">
        {/* Signal Bars */}
        <div className="flex items-end gap-[1.5px] h-3" aria-label="signal">
          {[1, 2, 3, 4].map((level) => {
            const heights = ['h-[4px]', 'h-[6.5px]', 'h-[9px]', 'h-[11.5px]'];
            return (
              <span
                key={level}
                className={`w-[2.5px] rounded-[1px] ${heights[level - 1]} ${
                  level <= appearance.signal ? activeBarColor : mutedBarColor
                }`}
              />
            );
          })}
        </div>

        {/* Network */}
        {appearance.network === 'WiFi' ? (
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12.55a11 11 0 0 1 14.08 0" />
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
            <circle cx="12" cy="19.5" r="1.2" fill="currentColor" stroke="none" />
          </svg>
        ) : (
          <span className="text-[11px] font-semibold leading-none">
            {appearance.network}
          </span>
        )}

        {/* Android optional battery percentage */}
        {appearance.os === 'android' && (
          <span className="text-[11px] font-medium tabular-nums">
            {appearance.battery}%
          </span>
        )}

        {/* Battery Icon */}
        <div className="flex items-center">
          <div
            className={`relative flex h-[12px] w-[24px] items-center rounded-[3.5px] border p-[1.5px] ${
              isDark ? 'border-white/50' : 'border-black/40'
            }`}
          >
            <div
              className={`h-full rounded-[1.5px] transition-all ${batteryFillColor}`}
              style={{ width: `${fillWidth}%` }}
            />
            {appearance.charging && (
              <svg
                className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
              </svg>
            )}
          </div>
          <div
            className={`ml-[1px] h-[4.5px] w-[1.8px] rounded-r-full ${
              isDark ? 'bg-white/50' : 'bg-black/40'
            }`}
          />
        </div>
      </div>
    </div>
  );
};
