import React from 'react';
import { ChatMember, ChatMessage, PhoneAppearance } from '../types';
import { PhoneStatusBar } from './PhoneStatusBar';

interface WeChatPreviewProps {
  title: string;
  isGroup: boolean;
  memberCount: number;
  members: ChatMember[];
  messages: ChatMessage[];
  appearance: PhoneAppearance;
  fullHeight?: boolean;
}

export const WeChatPreview: React.FC<WeChatPreviewProps> = ({
  title,
  isGroup,
  memberCount,
  members,
  messages,
  appearance,
  fullHeight = false,
}) => {
  const isDark = appearance.theme === 'dark';
  const memberMap = new Map(members.map((m) => [m.id, m]));
  const hasCustomBg = Boolean(appearance.backgroundImage);

  const navBg = isDark
    ? 'bg-[#111111] border-[#222222] text-white'
    : 'bg-[#EDEDED] border-[#DCDCDC] text-[#111111]';

  const chatBgClass = isDark ? 'bg-[#111111]' : 'bg-[#EDEDED]';

  const displayTitle = isGroup ? `${title} (${memberCount})` : title;

  return (
    <div
      className={`font-wechat flex w-[375px] flex-col overflow-hidden ${chatBgClass} ${
        fullHeight ? 'min-h-[667px]' : 'h-[680px]'
      }`}
    >
      {/* Status Bar */}
      <PhoneStatusBar appearance={appearance} />

      {/* WeChat Navigation Bar */}
      <div
        className={`relative flex h-11 shrink-0 items-center justify-between border-b px-3 ${navBg}`}
      >
        {/* Left: Back + Optional Unread Badge */}
        <div className="flex items-center gap-1">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
          {appearance.unreadCount > 0 && (
            <span
              className={`rounded-full px-1.5 py-[1px] text-[11px] font-medium leading-tight ${
                isDark
                  ? 'bg-[#2C2C2C] text-white'
                  : 'bg-[#D6D6D6] text-[#111111]'
              }`}
            >
              {appearance.unreadCount > 99 ? '99+' : appearance.unreadCount}
            </span>
          )}
        </div>

        {/* Center: Title + Earpiece Icon */}
        <div className="absolute left-1/2 flex max-w-[220px] -translate-x-1/2 items-center gap-1">
          <span className="truncate text-[16px] font-medium">{displayTitle}</span>
          {appearance.earpiece && (
            <svg
              className="h-3.5 w-3.5 shrink-0 opacity-60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
              <path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
            </svg>
          )}
        </div>

        {/* Right: More (...) */}
        <div className="flex items-center pr-1">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="5" cy="12" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
            <circle cx="19" cy="12" r="1.6" />
          </svg>
        </div>
      </div>

      {/* Chat Body */}
      <div
        className={`relative flex-1 px-3 py-3 ${
          fullHeight ? 'overflow-visible' : 'thin-scrollbar overflow-y-auto'
        }`}
        style={
          hasCustomBg
            ? {
                backgroundImage: `url(${appearance.backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : undefined
        }
      >
        <div className="flex flex-col gap-3.5">
          {messages.length === 0 && (
            <div className="py-16 text-center text-xs text-slate-400">
              暂无聊天内容，请在左侧编辑或插入消息
            </div>
          )}

          {messages.map((msg) => {
            if (msg.type === 'time') {
              return (
                <div key={msg.id} className="my-0.5 flex justify-center">
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] leading-tight ${
                      hasCustomBg
                        ? 'bg-black/30 text-white'
                        : isDark
                        ? 'text-[#737373]'
                        : 'text-[#9B9B9B]'
                    }`}
                  >
                    {msg.content}
                  </span>
                </div>
              );
            }

            const sender =
              (msg.senderId && memberMap.get(msg.senderId)) || members[0];
            const isSelf = Boolean(sender?.isSelf);

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${
                  isSelf ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Avatar */}
                <img
                  src={sender?.avatar}
                  alt={sender?.name || '头像'}
                  className="h-10 w-10 shrink-0 rounded-[4px] object-cover"
                />

                {/* Content Column */}
                <div
                  className={`flex max-w-[250px] flex-col ${
                    isSelf ? 'items-end' : 'items-start'
                  }`}
                >
                  {/* Group chat nickname */}
                  {isGroup && !isSelf && (
                    <span
                      className={`mb-1 px-0.5 text-[11px] leading-none ${
                        hasCustomBg
                          ? 'text-white drop-shadow'
                          : isDark
                          ? 'text-[#8C8C8C]'
                          : 'text-[#888888]'
                      }`}
                    >
                      {sender?.name}
                    </span>
                  )}

                  {/* Message Bubble by Type */}
                  {msg.type === 'text' && (
                    <div
                      className={`relative rounded-[4px] px-3 py-2 text-[15px] leading-[1.45] break-words whitespace-pre-wrap ${
                        isSelf
                          ? isDark
                            ? 'bg-[#3EB575] text-[#111111]'
                            : 'bg-[#95EC69] text-[#111111]'
                          : isDark
                          ? 'bg-[#2C2C2C] text-[#E5E5E5]'
                          : 'bg-white text-[#111111]'
                      }`}
                    >
                      {/* Bubble Tail */}
                      <span
                        className={`absolute top-[13px] h-2.5 w-2.5 rotate-45 ${
                          isSelf
                            ? `-right-[4px] ${
                                isDark ? 'bg-[#3EB575]' : 'bg-[#95EC69]'
                              }`
                            : `-left-[4px] ${
                                isDark ? 'bg-[#2C2C2C]' : 'bg-white'
                              }`
                        }`}
                      />
                      <span className="relative z-10">{msg.content}</span>
                    </div>
                  )}

                  {msg.type === 'image' && (
                    <div className="overflow-hidden rounded-[6px] shadow-sm">
                      <img
                        src={msg.imageUrl}
                        alt="聊天图片"
                        className="max-h-[210px] max-w-[165px] object-cover"
                      />
                    </div>
                  )}

                  {msg.type === 'voice' && (
                    <div className="flex items-center gap-2">
                      {isSelf && msg.unread && (
                        <span className="h-2 w-2 rounded-full bg-[#FA5151]" />
                      )}
                      <div
                        className={`relative flex items-center gap-1.5 rounded-[4px] px-3 py-2 text-[14px] ${
                          isSelf
                            ? `flex-row-reverse ${
                                isDark
                                  ? 'bg-[#3EB575] text-[#111111]'
                                  : 'bg-[#95EC69] text-[#111111]'
                              }`
                            : isDark
                            ? 'bg-[#2C2C2C] text-[#E5E5E5]'
                            : 'bg-white text-[#111111]'
                        }`}
                        style={{
                          width: `${Math.min(
                            200,
                            Math.max(72, 58 + (msg.duration || 5) * 4)
                          )}px`,
                        }}
                      >
                        <span
                          className={`absolute top-[13px] h-2.5 w-2.5 rotate-45 ${
                            isSelf
                              ? `-right-[4px] ${
                                  isDark ? 'bg-[#3EB575]' : 'bg-[#95EC69]'
                                }`
                              : `-left-[4px] ${
                                  isDark ? 'bg-[#2C2C2C]' : 'bg-white'
                                }`
                          }`}
                        />
                        <svg
                          className={`relative z-10 h-4 w-4 shrink-0 ${
                            isSelf ? 'rotate-180' : ''
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        >
                          <path d="M8.5 9.5a3.5 3.5 0 0 1 0 5" />
                          <path d="M12 7a7 7 0 0 1 0 10" />
                          <path d="M15.5 4.5a10.5 10.5 0 0 1 0 15" />
                        </svg>
                        <span className="relative z-10 tabular-nums">
                          {msg.duration || 10}&quot;
                        </span>
                      </div>
                      {!isSelf && msg.unread && (
                        <span className="h-2 w-2 rounded-full bg-[#FA5151]" />
                      )}
                    </div>
                  )}

                  {msg.type === 'redpacket' && (
                    <div className="relative w-[226px] overflow-hidden rounded-[5px] shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                      <div
                        className={`flex items-center gap-3 px-3.5 py-3 text-white ${
                          msg.claimed ? 'bg-[#F8C996]' : 'bg-[#FA9D3B]'
                        }`}
                      >
                        {/* Red Packet Icon */}
                        <div className="flex h-10 w-8 shrink-0 flex-col items-center justify-center rounded-[3px] bg-[#E54D42] relative overflow-hidden">
                          <div className="absolute top-0 h-3.5 w-full rounded-b-full bg-[#D13B30]" />
                          <div className="relative z-10 mt-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#F7D36B] text-[9px] font-bold text-[#C84336]">
                            ¥
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[15px] font-medium leading-snug">
                            {msg.content || '恭喜发财，大吉大利'}
                          </div>
                          {msg.claimed && (
                            <div className="mt-0.5 text-[11px] opacity-90">
                              已被领完
                            </div>
                          )}
                        </div>
                      </div>
                      <div
                        className={`px-3.5 py-1.5 text-[11px] ${
                          isDark
                            ? 'bg-[#262626] text-[#8C8C8C]'
                            : 'bg-white text-[#8C8C8C]'
                        }`}
                      >
                        微信红包
                      </div>
                    </div>
                  )}

                  {msg.type === 'transfer' && (
                    <div className="relative w-[226px] overflow-hidden rounded-[5px] shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                      <div
                        className={`flex items-center gap-3 px-3.5 py-3 text-white ${
                          msg.claimed ? 'bg-[#F8C996]' : 'bg-[#FA9D3B]'
                        }`}
                      >
                        {/* Transfer Icon */}
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.8px] border-white/95">
                          {msg.claimed ? (
                            <svg
                              className="h-4 w-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : (
                            <svg
                              className="h-4 w-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M7 10h10l-3-3" />
                              <path d="M17 14H7l3 3" />
                            </svg>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[16px] font-semibold leading-tight tabular-nums">
                            ¥{msg.amount || '100.00'}
                          </div>
                          <div className="mt-0.5 truncate text-[11.5px] opacity-95">
                            {msg.claimed
                              ? '已收款'
                              : msg.content || (isSelf ? '请收款' : '请收款')}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`px-3.5 py-1.5 text-[11px] ${
                          isDark
                            ? 'bg-[#262626] text-[#8C8C8C]'
                            : 'bg-white text-[#8C8C8C]'
                        }`}
                      >
                        微信转账
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom WeChat Input Bar */}
      <div
        className={`shrink-0 border-t px-2.5 pt-2 pb-1.5 ${
          isDark
            ? 'border-[#252525] bg-[#1E1E1E] text-[#D4D4D4]'
            : 'border-[#DCDCDC] bg-[#F7F7F7] text-[#181818]'
        }`}
      >
        <div className="flex items-center gap-2">
          {/* Voice / Keyboard Toggle */}
          <div className="flex h-7 w-7 shrink-0 items-center justify-center">
            {appearance.voiceInputMode ? (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <rect x="3" y="6" width="18" height="12" rx="2" />
                <path d="M7 10h1M11 10h2M16 10h1M7 14h10" />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <circle cx="12" cy="12" r="9.5" />
                <path d="M9.5 9.5a3.5 3.5 0 0 1 0 5" />
                <path d="M12.5 7.5a6.5 6.5 0 0 1 0 9" />
              </svg>
            )}
          </div>

          {/* Input Box or Hold to Talk */}
          {appearance.voiceInputMode ? (
            <div
              className={`flex h-9 flex-1 items-center justify-center rounded-[5px] text-[14px] font-medium ${
                isDark
                  ? 'bg-[#2C2C2C] text-[#E5E5E5]'
                  : 'bg-white text-[#181818]'
              }`}
            >
              按住 说话
            </div>
          ) : (
            <div
              className={`h-9 flex-1 rounded-[5px] ${
                isDark ? 'bg-[#2C2C2C]' : 'bg-white'
              }`}
            />
          )}

          {/* Emoji Icon */}
          <svg
            className="h-6 w-6 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <circle cx="12" cy="12" r="9.5" />
            <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
            <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" />
            <path d="M8.5 14.5a4 4 0 0 0 7 0" strokeLinecap="round" />
          </svg>

          {/* Plus Icon */}
          <svg
            className="h-6 w-6 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <circle cx="12" cy="12" r="9.5" />
            <path d="M12 8v8M8 12h8" strokeLinecap="round" />
          </svg>
        </div>

        {/* Home Indicator */}
        {appearance.os === 'ios' && (
          <div className="mt-3 mb-0.5 flex justify-center">
            <div
              className={`h-[4px] w-[132px] rounded-full ${
                isDark ? 'bg-white/75' : 'bg-black/80'
              }`}
            />
          </div>
        )}
      </div>
    </div>
  );
};
