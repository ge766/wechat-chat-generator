import React from 'react';
import { Shuffle } from 'lucide-react';
import { RevenueData } from '../types';

interface RevenuePanelProps {
  data: RevenueData;
  onChange: (next: RevenueData) => void;
}

export const RevenuePanel: React.FC<RevenuePanelProps> = ({
  data,
  onChange,
}) => {
  const handlePointChange = (index: number, raw: string) => {
    const val = Math.max(0, Number(raw) || 0);
    const nextDays = data.sevenDays.map((item, idx) =>
      idx === index ? { ...item, value: val } : item
    );
    onChange({ ...data, sevenDays: nextDays });
  };

  const handleRandomize = () => {
    const base = Math.floor(180 + Math.random() * 680);
    const nextDays = data.sevenDays.map((item) => ({
      ...item,
      value: Math.max(25, Math.round(base * (0.65 + Math.random() * 0.75))),
    }));
    const yesterday = nextDays[nextDays.length - 1]?.value ?? base;
    const prev = nextDays[nextDays.length - 2]?.value ?? base;
    const dayPct = (((yesterday - prev) / Math.max(prev, 1)) * 100).toFixed(1);
    const weekPct = (Math.random() * 36 - 8).toFixed(1);
    const monthTotal = (
      nextDays.reduce((sum, p) => sum + p.value, 0) * 3.8
    ).toFixed(2);

    onChange({
      ...data,
      yesterdayRevenue: yesterday.toFixed(2),
      monthRevenue: monthTotal,
      dayGrowth: `${Number(dayPct) >= 0 ? '+' : ''}${dayPct}%`,
      weekGrowth: `${Number(weekPct) >= 0 ? '+' : ''}${weekPct}%`,
      sevenDays: nextDays,
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            小程序名称
          </label>
          <input
            type="text"
            value={data.appName}
            onChange={(e) => onChange({ ...data, appName: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#07C160]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            昨日预估收入（元）
          </label>
          <input
            type="text"
            value={data.yesterdayRevenue}
            onChange={(e) =>
              onChange({ ...data, yesterdayRevenue: e.target.value })
            }
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#07C160]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            本月累计收入（元）
          </label>
          <input
            type="text"
            value={data.monthRevenue}
            onChange={(e) =>
              onChange({ ...data, monthRevenue: e.target.value })
            }
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#07C160]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            日环比
          </label>
          <input
            type="text"
            value={data.dayGrowth}
            onChange={(e) => onChange({ ...data, dayGrowth: e.target.value })}
            placeholder="+12.4%"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#07C160]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            周同比
          </label>
          <input
            type="text"
            value={data.weekGrowth}
            onChange={(e) => onChange({ ...data, weekGrowth: e.target.value })}
            placeholder="+24.8%"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#07C160]"
          />
        </div>
      </div>

      {/* 7-day trend values */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">
            近 7 日收入走势（元）
          </span>
          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-[#07C160] hover:text-[#07C160]"
          >
            <Shuffle className="h-3.5 w-3.5" />
            换一组走势
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {data.sevenDays.map((item, idx) => (
            <div key={item.date}>
              <div className="mb-1 text-center text-[11px] text-slate-500">
                {item.date}
              </div>
              <input
                type="number"
                min={0}
                value={item.value}
                onChange={(e) => handlePointChange(idx, e.target.value)}
                className="w-full rounded-md border border-slate-200 bg-white px-1.5 py-1 text-center text-xs outline-none focus:border-[#07C160]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
