import React, { useRef, useState } from 'react';
import {
  Clock,
  Gift,
  Image as ImageIcon,
  Mic,
  RefreshCw,
  ArrowLeftRight,
} from 'lucide-react';
import { ChatMember } from '../types';
import {
  formatCurrentTimeLabel,
  formatDatetimeLocal,
} from '../utils/templateParser';
import { readFileAsDataUrl } from '../utils/exportImage';

interface TemplateQuickEditorProps {
  members: ChatMember[];
  template: string;
  onTemplateChange: (next: string) => void;
  onRegisterImage: (key: string, dataUrl: string) => void;
  onGenerate: () => void;
}

export const TemplateQuickEditor: React.FC<TemplateQuickEditorProps> = ({
  members,
  template,
  onTemplateChange,
  onRegisterImage,
  onGenerate,
}) => {
  const [speakerCode, setSpeakerCode] = useState<string>(
    members[0]?.code || 'A'
  );
  const [customTime, setCustomTime] = useState<string>('');
  const imageInputRef = useRef<HTMLInputElement>(null);

  const activeSpeaker =
    members.find((m) => m.code === speakerCode) || members[0];
  const activeCode = activeSpeaker?.code || 'A';

  const appendLine = (line: string) => {
    const trimmed = template.trimEnd();
    onTemplateChange(trimmed ? `${trimmed}\n${line}` : line);
  };

  const handleInsertTime = () => {
    const label = customTime
      ? formatDatetimeLocal(customTime)
      : formatCurrentTimeLabel();
    appendLine(`时间：${label}`);
  };

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const key = `img_${Date.now().toString().slice(-5)}`;
      onRegisterImage(key, dataUrl);
      appendLine(`${activeCode}说：[图片：${key}]`);
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-4">
      {/* Quick Insert Section */}
      <div className="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
        <div className="text-sm font-semibold text-slate-800">快速插入</div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              当前发言人
            </label>
            <select
              value={activeCode}
              onChange={(e) => setSpeakerCode(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm outline-none focus:border-[#07C160]"
            >
              {members.map((m) => (
                <option key={m.id} value={m.code}>
                  {m.code}（{m.name}
                  {m.isSelf ? ' · 我' : ''}）
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              自定义聊天时间（可选）
            </label>
            <div className="flex gap-1.5">
              <input
                type="datetime-local"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs outline-none focus:border-[#07C160]"
              />
              <button
                type="button"
                onClick={handleInsertTime}
                className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-[#07C160] hover:text-[#07C160]"
              >
                插入时间
              </button>
            </div>
          </div>
        </div>

        {/* 5 Quick Insert Buttons */}
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          <button
            type="button"
            onClick={handleInsertTime}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs font-medium text-slate-700 transition hover:border-[#07C160] hover:text-[#07C160]"
          >
            <Clock className="h-3.5 w-3.5" />
            时间戳
          </button>

          <button
            type="button"
            onClick={() => imageInputRef.current?.click()}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs font-medium text-slate-700 transition hover:border-[#07C160] hover:text-[#07C160]"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            图片
          </button>

          <button
            type="button"
            onClick={() => appendLine(`${activeCode}说：[语音：10秒]`)}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs font-medium text-slate-700 transition hover:border-[#07C160] hover:text-[#07C160]"
          >
            <Mic className="h-3.5 w-3.5" />
            语音
          </button>

          <button
            type="button"
            onClick={() =>
              appendLine(`${activeCode}说：[红包：恭喜发财，大吉大利]`)
            }
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs font-medium text-slate-700 transition hover:border-[#07C160] hover:text-[#07C160]"
          >
            <Gift className="h-3.5 w-3.5" />
            红包
          </button>

          <button
            type="button"
            onClick={() =>
              appendLine(`${activeCode}说：[转账：100.00 备注信息]`)
            }
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs font-medium text-slate-700 transition hover:border-[#07C160] hover:text-[#07C160]"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            转账
          </button>
        </div>

        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          onChange={handleImagePick}
          className="hidden"
        />
      </div>

      {/* Template Textarea */}
      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-slate-800">
            对话内容模板
          </span>
          <span className="text-[11px] text-slate-500">
            格式：<code className="text-[#07C160]">A说：内容</code> /{' '}
            <code className="text-[#07C160]">B说：内容</code> /{' '}
            <code className="text-[#07C160]">时间：12月3日 22:53</code>
          </span>
        </div>

        <textarea
          rows={9}
          value={template}
          onChange={(e) => onTemplateChange(e.target.value)}
          placeholder="输入对话模板，每行一条消息..."
          className="thin-scrollbar w-full rounded-xl border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-800 outline-none focus:border-[#07C160]"
        />

        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            输入后自动实时预览，也可手动刷新
          </span>
          <button
            type="button"
            onClick={onGenerate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#07C160] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#06AD56]"
          >
            <RefreshCw className="h-4 w-4" />
            生成对话
          </button>
        </div>
      </div>
    </div>
  );
};
