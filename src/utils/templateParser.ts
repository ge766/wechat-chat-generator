import { ChatMember, ChatMessage } from '../types';
import { SAMPLE_CHAT_IMAGE } from './avatars';

export const DEFAULT_SINGLE_TEMPLATE = `时间：12月3日 22:50
A说：宝宝你下班了吗
B说：早下班了
A说：那你在干什么
B说：家里沙发趴着玩手机
A说：我就在家 我回哪去了???
B说：哈哈哈哈，忘了我们结婚了
B说：下班直接回我爸妈这里了
A说：[语音：8秒]
B说：[红包：恭喜发财，大吉大利]
A说：[转账：520.00 晚上买点好吃的]`;

export const DEFAULT_GROUP_TEMPLATE = `时间：今天 14:20
A说：大家下午三点的评审会别忘了
B说：收到，PPT 已经更新好了
C说：[语音：12秒]
D说：我刚到会议室，提前把投影连上了
B说：[红包：辛苦大家，喝杯奶茶]
A说：太给力了，一会见`;

/**
 * Parse lines of template text into structured ChatMessage objects.
 * Supported syntax:
 * - 时间：xxx / 时间: xxx
 * - A说：内容 / B说: 内容 / 昵称说：内容
 * - Special tokens inside message content:
 *   [语音：10秒]
 *   [红包：祝福语]
 *   [转账：100元 备注]
 *   [图片] or [图片：id]
 */
export function parseTemplateToMessages(
  template: string,
  members: ChatMember[],
  imageMap: Record<string, string>
): ChatMessage[] {
  const lines = template
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const messages: ChatMessage[] = [];

  lines.forEach((line, index) => {
    const timeMatch = line.match(/^时间[：:]\s*(.+)$/);
    if (timeMatch) {
      messages.push({
        id: `tpl-${index}-${Date.now()}`,
        type: 'time',
        content: timeMatch[1].trim(),
      });
      return;
    }

    const speakMatch = line.match(/^([^：:]+?)(?:说)?[：:]\s*(.+)$/);
    if (!speakMatch) {
      // Fallback: treat as first non-self member text
      const fallbackMember = members[0];
      messages.push({
        id: `tpl-${index}-${Date.now()}`,
        type: 'text',
        senderId: fallbackMember?.id,
        content: line,
      });
      return;
    }

    const rawSpeaker = speakMatch[1].trim();
    const rawBody = speakMatch[2].trim();

    // Match speaker by code (A/B/C/D), name, or "我"/"对方"
    let matchedMember = members.find(
      (m) =>
        m.code.toUpperCase() === rawSpeaker.toUpperCase() ||
        m.name === rawSpeaker
    );

    if (!matchedMember) {
      if (rawSpeaker === '我' || rawSpeaker.toLowerCase() === 'me') {
        matchedMember = members.find((m) => m.isSelf) || members[1] || members[0];
      } else if (rawSpeaker === '对方') {
        matchedMember = members.find((m) => !m.isSelf) || members[0];
      } else {
        matchedMember = members[0];
      }
    }

    const senderId = matchedMember?.id;

    // Check special tags
    const voiceMatch = rawBody.match(/^\[语音(?:[：:]\s*(\d+)\s*秒?)?\]$/);
    if (voiceMatch) {
      messages.push({
        id: `tpl-${index}-${Date.now()}`,
        type: 'voice',
        senderId,
        content: '',
        duration: Number(voiceMatch[1] || 10),
        unread: !matchedMember?.isSelf,
      });
      return;
    }

    const redPacketMatch = rawBody.match(/^\[红包(?:[：:]\s*(.+?))?\]$/);
    if (redPacketMatch) {
      messages.push({
        id: `tpl-${index}-${Date.now()}`,
        type: 'redpacket',
        senderId,
        content: (redPacketMatch[1] || '恭喜发财，大吉大利').trim(),
        claimed: false,
      });
      return;
    }

    const transferMatch = rawBody.match(/^\[转账(?:[：:]\s*(.+?))?\]$/);
    if (transferMatch) {
      const inner = (transferMatch[1] || '100.00').trim();
      const parts = inner.split(/\s+/);
      const rawAmount = parts[0].replace(/[元¥￥]/g, '');
      const numericAmount = Number(rawAmount);
      const formattedAmount = Number.isFinite(numericAmount)
        ? numericAmount.toFixed(2)
        : rawAmount || '100.00';
      const remark = parts.slice(1).join(' ') || '';

      messages.push({
        id: `tpl-${index}-${Date.now()}`,
        type: 'transfer',
        senderId,
        amount: formattedAmount,
        content: remark,
        claimed: false,
      });
      return;
    }

    const imageMatch = rawBody.match(/^\[图片(?:[：:]\s*(.+?))?\]$/);
    if (imageMatch) {
      const key = (imageMatch[1] || '').trim();
      messages.push({
        id: `tpl-${index}-${Date.now()}`,
        type: 'image',
        senderId,
        content: '图片',
        imageUrl: (key && imageMap[key]) || SAMPLE_CHAT_IMAGE,
      });
      return;
    }

    messages.push({
      id: `tpl-${index}-${Date.now()}`,
      type: 'text',
      senderId,
      content: rawBody,
    });
  });

  return messages;
}

export function formatCurrentTimeLabel(): string {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${month}月${day}日 ${hh}:${mm}`;
}

export function formatDatetimeLocal(value: string): string {
  if (!value) return formatCurrentTimeLabel();
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${month}月${day}日 ${hh}:${mm}`;
}
