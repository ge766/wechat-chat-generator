import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Image as ImageIcon,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ChatMember,
  ChatMessage,
  NetworkType,
  PhoneAppearance,
} from '../types';
import { readFileAsDataUrl } from '../utils/exportImage';
import { formatCurrentTimeLabel } from '../utils/templateParser';

interface AdvancedPanelProps {
  chatTitle: string;
  onChatTitleChange: (next: string) => void;
  appearance: PhoneAppearance;
  onAppearanceChange: (patch: Partial<PhoneAppearance>) => void;
  members: ChatMember[];
  messages: ChatMessage[];
  onMessagesChange: (next: ChatMessage[]) => void;
}

export const AdvancedPanel: React.FC<AdvancedPanelProps> = ({
  chatTitle,
  onChatTitleChange,
  appearance,
  onAppearanceChange,
  members,
  messages,
  onMessagesChange,
}) => {
  const [subTab, setSubTab] = useState<'appearance' | 'messages'>('appearance');
  const [selectedSenderId, setSelectedSenderId] = useState<string>(
    members[0]?.id || ''
  );
  const [textInput, setTextInput] = useState('');
  const [timeInput, setTimeInput] = useState(formatCurrentTimeLabel());
  const [voiceDuration, setVoiceDuration] = useState(8);
  const [voiceUnread, setVoiceUnread] = useState(true);
  const [packetText, setPacketText] = useState('恭喜发财，大吉大利');
  const [transferAmount, setTransferAmount] = useState('200.00');
  const [transferRemark, setTransferRemark] = useState('转账给你');
  const [isClaimed, setIsClaimed] = useState(false);

  const bgInputRef = useRef<HTMLInputElement>(null);
  const msgImgInputRef = useRef<HTMLInputElement>(null);

  const activeSenderId =
    members.find((m) => m.id === selectedSenderId)?.id || members[0]?.id;

  const appendMessage = (msg: ChatMessage) => {
    onMessagesChange([...messages, msg]);
  };

  const handleUploadBg = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onAppearanceChange({ backgroundImage: dataUrl });
    } finally {
      e.target.value = '';
    }
  };

  const handleUploadMsgImage = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      appendMessage({
        id: `adv-${Date.now()}`,
        type: 'image',
        senderId: activeSenderId,
        content: '图片',
        imageUrl: dataUrl,
      });
    } finally {
      e.target.value = '';
    }
  };

  const moveMessage = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= messages.length) return;
    const next = [...messages];
    [next[index], next[target]] = [next[target], next[index]];
    onMessagesChange(next);
  };

  const deleteMessage = (id: string) => {
    onMessagesChange(messages.filter((m) => m.id !== id));
  };

  const toggleClaimed = (id: string) => {
    onMessagesChange(
      messages.map((m) => (m.id === id ? { ...m, claimed: !m.claimed } : m))
    );
  };

  return (
    <div className="space-y-4">
      {/* Sub-tabs */}
      <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-sm">
        <button
          type="button"
          onClick={() => setSubTab('appearance')}
          className={`rounded-lg py-2 font-medium transition ${
            subTab === 'appearance'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          外观设置
        </button>
        <button
          type="button"
          onClick={() => setSubTab('messages')}
          className={`rounded-lg py-2 font-medium transition ${
            subTab === 'messages'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          逐条对话设置 ({messages.length})
        </button>
      </div>

      {subTab === 'appearance' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                系统风格
              </label>
              <div className="grid grid-cols-2 rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => onAppearanceChange({ os: 'ios' })}
                  className={`rounded-md py-1.5 font-medium ${
                    appearance.os === 'ios'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  iOS
                </button>
                <button
                  type="button"
                  onClick={() => onAppearanceChange({ os: 'android' })}
                  className={`rounded-md py-1.5 font-medium ${
                    appearance.os === 'android'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  安卓
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                外观主题
              </label>
              <div className="grid grid-cols-2 rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => onAppearanceChange({ theme: 'light' })}
                  className={`rounded-md py-1.5 font-medium ${
                    appearance.theme === 'light'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  浅色
                </button>
                <button
                  type="button"
                  onClick={() => onAppearanceChange({ theme: 'dark' })}
                  className={`rounded-md py-1.5 font-medium ${
                    appearance.theme === 'dark'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  深色
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                聊天标题
              </label>
              <input
                type="text"
                value={chatTitle}
                onChange={(e) => onChatTitleChange(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-[#07C160]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                左上角未读数
              </label>
              <input
                type="number"
                min={0}
                max={999}
                value={appearance.unreadCount}
                onChange={(e) =>
                  onAppearanceChange({
                    unreadCount: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-[#07C160]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                手机时间
              </label>
              <input
                type="text"
                value={appearance.time}
                onChange={(e) => onAppearanceChange({ time: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-[#07C160]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                网络 / 信号
              </label>
              <div className="flex gap-1.5">
                <select
                  value={appearance.network}
                  onChange={(e) =>
                    onAppearanceChange({
                      network: e.target.value as NetworkType,
                    })
                  }
                  className="w-1/2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs outline-none focus:border-[#07C160]"
                >
                  <option value="5G">5G</option>
                  <option value="4G">4G</option>
                  <option value="3G">3G</option>
                  <option value="WiFi">WiFi</option>
                </select>
                <select
                  value={appearance.signal}
                  onChange={(e) =>
                    onAppearanceChange({ signal: Number(e.target.value) })
                  }
                  className="w-1/2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs outline-none focus:border-[#07C160]"
                >
                  <option value={4}>4格</option>
                  <option value={3}>3格</option>
                  <option value={2}>2格</option>
                  <option value={1}>1格</option>
                </select>
              </div>
            </div>
          </div>

          {/* Battery */}
          <div>
            <div className="mb-1 flex justify-between text-xs font-medium text-slate-600">
              <span>电量百分比</span>
              <span>{appearance.battery}%</span>
            </div>
            <input
              type="range"
              min={1}
              max={100}
              value={appearance.battery}
              onChange={(e) =>
                onAppearanceChange({ battery: Number(e.target.value) })
              }
              className="h-2 w-full cursor-pointer accent-[#07C160]"
            />
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700">
              <span>充电状态</span>
              <input
                type="checkbox"
                checked={appearance.charging}
                onChange={(e) =>
                  onAppearanceChange({ charging: e.target.checked })
                }
                className="h-4 w-4 accent-[#07C160]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700">
              <span>听筒模式</span>
              <input
                type="checkbox"
                checked={appearance.earpiece}
                onChange={(e) =>
                  onAppearanceChange({ earpiece: e.target.checked })
                }
                className="h-4 w-4 accent-[#07C160]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700">
              <span>语音输入栏</span>
              <input
                type="checkbox"
                checked={appearance.voiceInputMode}
                onChange={(e) =>
                  onAppearanceChange({ voiceInputMode: e.target.checked })
                }
                className="h-4 w-4 accent-[#07C160]"
              />
            </label>
          </div>

          {/* Background Upload */}
          <div>
            <div className="mb-1.5 text-xs font-medium text-slate-600">
              自定义聊天背景图
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => bgInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-[#07C160] hover:text-[#07C160]"
              >
                <Upload className="h-3.5 w-3.5" />
                选择背景图
              </button>
              {appearance.backgroundImage && (
                <button
                  type="button"
                  onClick={() => onAppearanceChange({ backgroundImage: '' })}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-2 text-xs text-red-600 hover:bg-red-100"
                >
                  <X className="h-3.5 w-3.5" />
                  清除背景
                </button>
              )}
              <input
                ref={bgInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadBg}
                className="hidden"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Sender Selector */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              选择发送人
            </label>
            <select
              value={activeSenderId}
              onChange={(e) => setSelectedSenderId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm outline-none focus:border-[#07C160]"
            >
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} {m.isSelf ? '（我）' : '（对方）'}
                </option>
              ))}
            </select>
          </div>

          {/* Add Text */}
          <div className="flex gap-2">
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="输入文字消息内容..."
              className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-[#07C160]"
            />
            <button
              type="button"
              onClick={() => {
                if (!textInput.trim()) return;
                appendMessage({
                  id: `adv-${Date.now()}`,
                  type: 'text',
                  senderId: activeSenderId,
                  content: textInput.trim(),
                });
                setTextInput('');
              }}
              className="shrink-0 rounded-lg bg-[#07C160] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#06AD56]"
            >
              添加文字
            </button>
          </div>

          {/* Add Time & Image */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="flex gap-1.5">
              <input
                type="text"
                value={timeInput}
                onChange={(e) => setTimeInput(e.target.value)}
                placeholder="例如：下午 15:30"
                className="min-w-0 flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-[#07C160]"
              />
              <button
                type="button"
                onClick={() =>
                  appendMessage({
                    id: `adv-${Date.now()}`,
                    type: 'time',
                    content: timeInput.trim() || formatCurrentTimeLabel(),
                  })
                }
                className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-[#07C160] hover:text-[#07C160]"
              >
                添加时间
              </button>
            </div>

            <button
              type="button"
              onClick={() => msgImgInputRef.current?.click()}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#07C160] hover:text-[#07C160]"
            >
              <ImageIcon className="h-3.5 w-3.5" />
              上传并添加图片消息
            </button>
            <input
              ref={msgImgInputRef}
              type="file"
              accept="image/*"
              onChange={handleUploadMsgImage}
              className="hidden"
            />
          </div>

          {/* Voice / RedPacket / Transfer */}
          <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-slate-50 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-600">语音时长(秒)</span>
              <input
                type="number"
                min={1}
                max={60}
                value={voiceDuration}
                onChange={(e) => setVoiceDuration(Number(e.target.value) || 5)}
                className="w-16 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs"
              />
              <label className="flex items-center gap-1 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={voiceUnread}
                  onChange={(e) => setVoiceUnread(e.target.checked)}
                  className="accent-[#07C160]"
                />
                未读红点
              </label>
              <button
                type="button"
                onClick={() =>
                  appendMessage({
                    id: `adv-${Date.now()}`,
                    type: 'voice',
                    senderId: activeSenderId,
                    content: '',
                    duration: voiceDuration,
                    unread: voiceUnread,
                  })
                }
                className="ml-auto rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#07C160] hover:text-[#07C160]"
              >
                添加语音
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={packetText}
                onChange={(e) => setPacketText(e.target.value)}
                placeholder="红包祝福语"
                className="min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  appendMessage({
                    id: `adv-${Date.now()}`,
                    type: 'redpacket',
                    senderId: activeSenderId,
                    content: packetText || '恭喜发财，大吉大利',
                    claimed: isClaimed,
                  })
                }
                className="rounded-md bg-[#FA9D3B] px-2.5 py-1 text-xs font-medium text-white hover:opacity-90"
              >
                添加红包
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={transferAmount}
                onChange={(e) => setTransferAmount(e.target.value)}
                placeholder="金额"
                className="w-24 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs"
              />
              <input
                type="text"
                value={transferRemark}
                onChange={(e) => setTransferRemark(e.target.value)}
                placeholder="转账备注"
                className="min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs"
              />
              <label className="flex items-center gap-1 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={isClaimed}
                  onChange={(e) => setIsClaimed(e.target.checked)}
                  className="accent-[#07C160]"
                />
                已领/已收
              </label>
              <button
                type="button"
                onClick={() =>
                  appendMessage({
                    id: `adv-${Date.now()}`,
                    type: 'transfer',
                    senderId: activeSenderId,
                    amount: transferAmount || '100.00',
                    content: transferRemark,
                    claimed: isClaimed,
                  })
                }
                className="rounded-md bg-[#FA9D3B] px-2.5 py-1 text-xs font-medium text-white hover:opacity-90"
              >
                添加转账
              </button>
            </div>
          </div>

          {/* Existing Message List */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                当前消息列表（可排序 / 删改）
              </span>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => onMessagesChange([])}
                  className="text-xs text-red-500 hover:underline"
                >
                  清空全部
                </button>
              )}
            </div>

            <div className="thin-scrollbar max-h-56 space-y-1.5 overflow-y-auto pr-1">
              {messages.map((msg, idx) => {
                const sender = members.find((m) => m.id === msg.senderId);
                const summary =
                  msg.type === 'time'
                    ? `[时间] ${msg.content}`
                    : msg.type === 'voice'
                    ? `[语音] ${msg.duration}"`
                    : msg.type === 'redpacket'
                    ? `[红包] ${msg.content}`
                    : msg.type === 'transfer'
                    ? `[转账] ¥${msg.amount} ${msg.content}`
                    : msg.type === 'image'
                    ? '[图片消息]'
                    : msg.content;

                return (
                  <div
                    key={msg.id}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                      {msg.type === 'time' ? '系统' : sender?.name || '成员'}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-slate-700">
                      {summary}
                    </span>

                    {(msg.type === 'redpacket' || msg.type === 'transfer') && (
                      <button
                        type="button"
                        onClick={() => toggleClaimed(msg.id)}
                        title="切换已领取/已收款状态"
                        className={`p-1 ${
                          msg.claimed ? 'text-[#07C160]' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => moveMessage(idx, -1)}
                      disabled={idx === 0}
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveMessage(idx, 1)}
                      disabled={idx === messages.length - 1}
                      className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMessage(msg.id)}
                      className="p-1 text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
