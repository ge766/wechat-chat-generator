import React from 'react';
import { NetworkType, PhoneAppearance } from '../types';

interface BasicAppearanceBarProps {
  appearance: PhoneAppearance;
  onChange: (patch: Partial<PhoneAppearance>) => void;
}

export const BasicAppearanceBar: React.FC<BasicAppearanceBarProps> = ({
  appearance,
  onChange,
}) => {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">
          手机时间
        </label>
        <input
          type="text"
          value={appearance.time}
          onChange={(e) => onChange({ time: e.target.value })}
          placeholder="22:53"
          className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-[#07C160]"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">
          信号强度
        </label>
        <select
          value={appearance.signal}
          onChange={(e) => onChange({ signal: Number(e.target.value) })}
          className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm outline-none focus:border-[#07C160]"
        >
          <option value={4}>4 格（满格）</option>
          <option value={3}>3 格</option>
          <option value={2}>2 格</option>
          <option value={1}>1 格</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">
          网络类型
        </label>
        <select
          value={appearance.network}
          onChange={(e) =>
            onChange({ network: e.target.value as NetworkType })
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm outline-none focus:border-[#07C160]"
        >
          <option value="5G">5G</option>
          <option value="4G">4G</option>
          <option value="3G">3G</option>
          <option value="WiFi">WiFi</option>
        </select>
      </div>

      <div className="col-span-2 sm:col-span-2">
        <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-600">
          <span>手机电量</span>
          <span className="tabular-nums text-slate-500">
            {appearance.battery}%
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={100}
          value={appearance.battery}
          onChange={(e) => onChange({ battery: Number(e.target.value) })}
          className="h-2 w-full cursor-pointer accent-[#07C160]"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">
          外观模式
        </label>
        <div className="grid grid-cols-2 rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => onChange({ theme: 'light' })}
            className={`rounded-md py-1 font-medium transition ${
              appearance.theme === 'light'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            浅色
          </button>
          <button
            type="button"
            onClick={() => onChange({ theme: 'dark' })}
            className={`rounded-md py-1 font-medium transition ${
              appearance.theme === 'dark'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            深色
          </button>
        </div>
      </div>
    </div>
  );
};
