import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileImage,
  MessageCircle,
  Plus,
  Settings,
  Trash2,
  TrendingUp,
  Upload,
  Users,
} from 'lucide-react';
import {
  ChatMember,
  ChatMessage,
  PhoneAppearance,
  RevenueData,
  TabMode,
} from './types';
import { PRESET_AVATARS } from './utils/avatars';
import {
  DEFAULT_GROUP_TEMPLATE,
  DEFAULT_SINGLE_TEMPLATE,
  parseTemplateToMessages,
} from './utils/templateParser';
import {
  copyNodeAsPng,
  downloadNodeAsPng,
  readFileAsDataUrl,
} from './utils/exportImage';
import { WeChatPreview } from './components/WeChatPreview';
import { RevenuePreview } from './components/RevenuePreview';
import { AvatarPicker } from './components/AvatarPicker';
import { BasicAppearanceBar } from './components/BasicAppearanceBar';
import { TemplateQuickEditor } from './components/TemplateQuickEditor';
import { AdvancedPanel } from './components/AdvancedPanel';
import { RevenuePanel } from './components/RevenuePanel';

const DEFAULT_APPEARANCE: PhoneAppearance = {
  time: '22:53',
  signal: 4,
  network: '5G',
  battery: 88,
  charging: false,
  theme: 'light',
  os: 'ios',
  earpiece: false,
  unreadCount: 12,
  voiceInputMode: false,
  backgroundImage: '',
};

const DEFAULT_SINGLE_MEMBERS: ChatMember[] = [
  {
    id: 'single-other',
    code: 'A',
    name: '陈小美',
    avatar: PRESET_AVATARS[0],
    isSelf: false,
  },
  {
    id: 'single-self',
    code: 'B',
    name: '我',
    avatar: PRESET_AVATARS[2],
    isSelf: true,
  },
];

const DEFAULT_GROUP_MEMBERS: ChatMember[] = [
  {
    id: 'grp-a',
    code: 'A',
    name: '产品-林姐',
    avatar: PRESET_AVATARS[2],
    isSelf: false,
  },
  {
    id: 'grp-b',
    code: 'B',
    name: '我',
    avatar: PRESET_AVATARS[3],
    isSelf: true,
  },
  {
    id: 'grp-c',
    code: 'C',
    name: '前端-阿凯',
    avatar: PRESET_AVATARS[1],
    isSelf: false,
  },
  {
    id: 'grp-d',
    code: 'D',
    name: '设计-小鹿',
    avatar: PRESET_AVATARS[4],
    isSelf: false,
  },
];

const DEFAULT_REVENUE: RevenueData = {
  appName: '轻工具助手',
  yesterdayRevenue: '428.60',
  monthRevenue: '9,842.35',
  dayGrowth: '+18.4%',
  weekGrowth: '+31.2%',
  sevenDays: [
    { date: '11-27', value: 265 },
    { date: '11-28', value: 312 },
    { date: '11-29', value: 298 },
    { date: '11-30', value: 364 },
    { date: '12-01', value: 410 },
    { date: '12-02', value: 362 },
    { date: '12-03', value: 429 },
  ],
};

export function App() {
  const [activeTab, setActiveTab] = useState<TabMode>('single');
  const [lastChatMode, setLastChatMode] = useState<'single' | 'group'>('single');
  const [appearance, setAppearance] =
    useState<PhoneAppearance>(DEFAULT_APPEARANCE);

  // Uploaded template images lookup
  const [imageMap, setImageMap] = useState<Record<string, string>>({});

  // Single chat state
  const [singleMembers, setSingleMembers] = useState<ChatMember[]>(
    DEFAULT_SINGLE_MEMBERS
  );
  const [singleTemplate, setSingleTemplate] = useState<string>(
    DEFAULT_SINGLE_TEMPLATE
  );
  const [singleMessages, setSingleMessages] = useState<ChatMessage[]>(() =>
    parseTemplateToMessages(DEFAULT_SINGLE_TEMPLATE, DEFAULT_SINGLE_MEMBERS, {})
  );

  // Group chat state
  const [groupName, setGroupName] = useState<string>('产品项目冲刺群');
  const [groupMembers, setGroupMembers] = useState<ChatMember[]>(
    DEFAULT_GROUP_MEMBERS
  );
  const [groupTemplate, setGroupTemplate] = useState<string>(
    DEFAULT_GROUP_TEMPLATE
  );
  const [groupMessages, setGroupMessages] = useState<ChatMessage[]>(() =>
    parseTemplateToMessages(DEFAULT_GROUP_TEMPLATE, DEFAULT_GROUP_MEMBERS, {})
  );

  // Mini program revenue state
  const [revenueData, setRevenueData] = useState<RevenueData>(DEFAULT_REVENUE);

  // Toast & export state
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState<string>('');

  const previewRef = useRef<HTMLDivElement>(null);
  const longPreviewRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Sync template edits in real time for single/group modes
  const handleSingleTemplateChange = (next: string) => {
    setSingleTemplate(next);
    setSingleMessages(parseTemplateToMessages(next, singleMembers, imageMap));
  };

  const handleGroupTemplateChange = (next: string) => {
    setGroupTemplate(next);
    setGroupMessages(parseTemplateToMessages(next, groupMembers, imageMap));
  };

  const registerImage = (key: string, dataUrl: string) => {
    setImageMap((prev) => {
      const nextMap = { ...prev, [key]: dataUrl };
      if (activeTab === 'single') {
        setSingleMessages(
          parseTemplateToMessages(singleTemplate, singleMembers, nextMap)
        );
      } else if (activeTab === 'group') {
        setGroupMessages(
          parseTemplateToMessages(groupTemplate, groupMembers, nextMap)
        );
      }
      return nextMap;
    });
  };

  const updateAppearance = (patch: Partial<PhoneAppearance>) => {
    setAppearance((prev) => ({ ...prev, ...patch }));
  };

  const handleSwitchTab = (tab: TabMode) => {
    setActiveTab(tab);
    if (tab === 'single' || tab === 'group') {
      setLastChatMode(tab);
    }
  };

  // Current preview context
  const isGroupPreview =
    activeTab === 'group' ||
    (activeTab === 'advanced' && lastChatMode === 'group');

  const activeMembers = isGroupPreview ? groupMembers : singleMembers;
  const activeMessages = isGroupPreview ? groupMessages : singleMessages;
  const activeTitle = useMemo(() => {
    if (isGroupPreview) return groupName || '微信群聊';
    return singleMembers[0]?.name || '微信好友';
  }, [isGroupPreview, groupName, singleMembers]);

  // Group member helpers
  const updateGroupMember = (id: string, patch: Partial<ChatMember>) => {
    setGroupMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...patch } : m))
    );
  };

  const addGroupMember = () => {
    const nextIndex = groupMembers.length;
    const code = String.fromCharCode(65 + (nextIndex % 26));
    const newMember: ChatMember = {
      id: `grp-${Date.now()}`,
      code,
      name: `成员${code}`,
      avatar: PRESET_AVATARS[nextIndex % PRESET_AVATARS.length],
      isSelf: false,
    };
    setGroupMembers((prev) => [...prev, newMember]);
  };

  const removeGroupMember = (id: string) => {
    if (groupMembers.length <= 2) {
      showToast('群聊至少保留 2 位成员');
      return;
    }
    setGroupMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const handleGroupAvatarUpload = async (
    id: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      updateGroupMember(id, { avatar: dataUrl });
    } finally {
      e.target.value = '';
    }
  };

  // Export handlers
  const handleExportNormal = async () => {
    if (!previewRef.current || exporting) return;
    setExporting(true);
    try {
      const prefix =
        activeTab === 'revenue'
          ? 'wechat-revenue'
          : isGroupPreview
          ? 'wechat-group'
          : 'wechat-chat';
      await downloadNodeAsPng(
        previewRef.current,
        `${prefix}-${Date.now()}.png`
      );
      showToast('高清无水印截图已导出');
    } catch (err) {
      showToast(err instanceof Error ? err.message : '导出失败，请重试');
    } finally {
      setExporting(false);
    }
  };

  const handleCopyImage = async () => {
    if (!previewRef.current || exporting) return;
    setExporting(true);
    try {
      await copyNodeAsPng(previewRef.current);
      showToast('图片已复制到剪贴板');
    } catch (err) {
      showToast(err instanceof Error ? err.message : '复制失败，请点击导出截图');
    } finally {
      setExporting(false);
    }
  };

  const handleExportLong = async () => {
    if (!longPreviewRef.current || exporting) return;
    setExporting(true);
    try {
      await downloadNodeAsPng(
        longPreviewRef.current,
        `wechat-long-${Date.now()}.png`
      );
      showToast('完整长截图已导出');
    } catch (err) {
      showToast(err instanceof Error ? err.message : '长截图导出失败，请重试');
    } finally {
      setExporting(false);
    }
  };

  const tabs: { id: TabMode; label: string; icon: React.ReactNode }[] = [
    {
      id: 'single',
      label: '微信单聊',
      icon: <MessageCircle className="h-4 w-4" />,
    },
    {
      id: 'group',
      label: '群聊天',
      icon: <Users className="h-4 w-4" />,
    },
    {
      id: 'advanced',
      label: '高级设置',
      icon: <Settings className="h-4 w-4" />,
    },
    {
      id: 'revenue',
      label: '小程序收益图',
      icon: <TrendingUp className="h-4 w-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            微信聊天记录生成器
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            免费在线微信聊天截图制作工具 · 纯本地生成、无水印、支持高清长截图
          </p>

          {/* 4-Mode Navigation Tabs */}
          <nav className="mt-5 inline-flex flex-wrap justify-center gap-1.5 rounded-2xl bg-slate-100 p-1.5">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSwitchTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition ${
                    active
                      ? 'bg-[#07C160] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main 2-Column Workspace */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Column: Editor Card */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-7">
            {activeTab === 'single' && (
              <div className="space-y-5">
                <div>
                  <h2 className="mb-3 text-base font-semibold text-slate-900">
                    基本信息
                  </h2>
                  <BasicAppearanceBar
                    appearance={appearance}
                    onChange={updateAppearance}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    对方昵称
                  </label>
                  <input
                    type="text"
                    value={singleMembers[0]?.name || ''}
                    onChange={(e) =>
                      setSingleMembers((prev) =>
                        prev.map((m, i) =>
                          i === 0 ? { ...m, name: e.target.value } : m
                        )
                      )
                    }
                    placeholder="输入对方昵称"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#07C160]"
                  />
                </div>

                <div className="space-y-4 border-t border-slate-100 pt-4">
                  <AvatarPicker
                    label="对方头像（A）"
                    value={singleMembers[0]?.avatar || ''}
                    onChange={(avatar) =>
                      setSingleMembers((prev) =>
                        prev.map((m, i) => (i === 0 ? { ...m, avatar } : m))
                      )
                    }
                  />
                  <AvatarPicker
                    label="我的头像（B）"
                    value={singleMembers[1]?.avatar || ''}
                    onChange={(avatar) =>
                      setSingleMembers((prev) =>
                        prev.map((m, i) => (i === 1 ? { ...m, avatar } : m))
                      )
                    }
                  />
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <TemplateQuickEditor
                    members={singleMembers}
                    template={singleTemplate}
                    onTemplateChange={handleSingleTemplateChange}
                    onRegisterImage={registerImage}
                    onGenerate={() => {
                      setSingleMessages(
                        parseTemplateToMessages(
                          singleTemplate,
                          singleMembers,
                          imageMap
                        )
                      );
                      showToast('对话已重新生成');
                    }}
                  />
                </div>
              </div>
            )}

            {activeTab === 'group' && (
              <div className="space-y-5">
                <div>
                  <h2 className="mb-3 text-base font-semibold text-slate-900">
                    群聊设置
                  </h2>
                  <div className="mb-3">
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      群聊名称
                    </label>
                    <input
                      type="text"
                      value={groupName}
                      onChange={(e) => setGroupName(e.target.value)}
                      placeholder="输入群聊名称"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#07C160]"
                    />
                  </div>
                  <BasicAppearanceBar
                    appearance={appearance}
                    onChange={updateAppearance}
                  />
                </div>

                {/* Group Members */}
                <div className="border-t border-slate-100 pt-4">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-800">
                      群成员（{groupMembers.length} 人）
                    </span>
                    <button
                      type="button"
                      onClick={addGroupMember}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#07C160]/40 bg-[#07C160]/10 px-2.5 py-1 text-xs font-medium text-[#07C160] hover:bg-[#07C160]/15"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      添加成员
                    </button>
                  </div>

                  <div className="space-y-2">
                    {groupMembers.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2"
                      >
                        <label
                          className="group relative h-9 w-9 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-slate-200"
                          title="点击更换头像"
                        >
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                            <Upload className="h-3.5 w-3.5 text-white" />
                          </div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleGroupAvatarUpload(member.id, e)
                            }
                            className="hidden"
                          />
                        </label>

                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-xs font-bold text-slate-600 shadow-sm">
                          {member.code}
                        </span>

                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) =>
                            updateGroupMember(member.id, {
                              name: e.target.value,
                            })
                          }
                          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs outline-none focus:border-[#07C160]"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setGroupMembers((prev) =>
                              prev.map((m) => ({
                                ...m,
                                isSelf: m.id === member.id,
                              }))
                            )
                          }
                          className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-medium transition ${
                            member.isSelf
                              ? 'bg-[#07C160] text-white'
                              : 'border border-slate-200 bg-white text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          {member.isSelf ? '我' : '设为我'}
                        </button>

                        <button
                          type="button"
                          onClick={() => removeGroupMember(member.id)}
                          className="p-1 text-slate-400 hover:text-red-500"
                          title="删除成员"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <TemplateQuickEditor
                    members={groupMembers}
                    template={groupTemplate}
                    onTemplateChange={handleGroupTemplateChange}
                    onRegisterImage={registerImage}
                    onGenerate={() => {
                      setGroupMessages(
                        parseTemplateToMessages(
                          groupTemplate,
                          groupMembers,
                          imageMap
                        )
                      );
                      showToast('群聊对话已重新生成');
                    }}
                  />
                </div>
              </div>
            )}

            {activeTab === 'advanced' && (
              <AdvancedPanel
                chatTitle={activeTitle}
                onChatTitleChange={(next) => {
                  if (isGroupPreview) {
                    setGroupName(next);
                  } else {
                    setSingleMembers((prev) =>
                      prev.map((m, i) => (i === 0 ? { ...m, name: next } : m))
                    );
                  }
                }}
                appearance={appearance}
                onAppearanceChange={updateAppearance}
                members={activeMembers}
                messages={activeMessages}
                onMessagesChange={(next) => {
                  if (isGroupPreview) {
                    setGroupMessages(next);
                  } else {
                    setSingleMessages(next);
                  }
                }}
              />
            )}

            {activeTab === 'revenue' && (
              <div className="space-y-5">
                <div>
                  <h2 className="mb-3 text-base font-semibold text-slate-900">
                    小程序收益图设置
                  </h2>
                  <BasicAppearanceBar
                    appearance={appearance}
                    onChange={updateAppearance}
                  />
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <RevenuePanel data={revenueData} onChange={setRevenueData} />
                </div>
              </div>
            )}
          </section>

          {/* Right Column: Live Mobile Preview + Export Controls */}
          <aside className="flex flex-col items-center lg:sticky lg:top-6 lg:col-span-5">
            <div className="mb-2.5 flex w-full max-w-[399px] items-center justify-between px-1">
              <span className="text-sm font-semibold text-slate-700">
                {activeTab === 'revenue'
                  ? '小程序收益图预览'
                  : '微信对话窗口预览'}
              </span>
              <span className="rounded-full bg-[#07C160]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#07C160]">
                3x 高清无水印
              </span>
            </div>

            {/* Phone Shell */}
            <div className="rounded-[28px] border-[6px] border-slate-900 bg-slate-900 p-0.5 shadow-xl">
              <div
                ref={previewRef}
                className="overflow-hidden rounded-[22px]"
              >
                {activeTab === 'revenue' ? (
                  <RevenuePreview data={revenueData} appearance={appearance} />
                ) : (
                  <WeChatPreview
                    title={activeTitle}
                    isGroup={isGroupPreview}
                    memberCount={activeMembers.length}
                    members={activeMembers}
                    messages={activeMessages}
                    appearance={appearance}
                  />
                )}
              </div>
            </div>

            {/* Export Action Buttons */}
            <div className="mt-4 flex w-full max-w-[399px] flex-wrap justify-center gap-2.5">
              <button
                type="button"
                disabled={exporting}
                onClick={handleExportNormal}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#07C160] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#06AD56] disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                导出截图
              </button>

              <button
                type="button"
                disabled={exporting}
                onClick={handleCopyImage}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-[#07C160] hover:text-[#07C160] disabled:opacity-60"
              >
                <Copy className="h-4 w-4" />
                复制图片
              </button>

              {activeTab !== 'revenue' && (
                <button
                  type="button"
                  disabled={exporting}
                  onClick={handleExportLong}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-[#07C160] hover:text-[#07C160] disabled:opacity-60"
                >
                  <FileImage className="h-4 w-4" />
                  导出完整长截图（不截断）
                </button>
              )}
            </div>
          </aside>
        </div>
      </main>

      {/* Off-screen full-height preview strictly for long screenshot export */}
      {activeTab !== 'revenue' && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-[-9999px] top-0"
        >
          <div ref={longPreviewRef}>
            <WeChatPreview
              title={activeTitle}
              isGroup={isGroupPreview}
              memberCount={activeMembers.length}
              members={activeMembers}
              messages={activeMessages}
              appearance={appearance}
              fullHeight
            />
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-lg">
          <Check className="h-3.5 w-3.5 text-[#07C160]" />
          {toast}
        </div>
      )}

      {/* Clean Disclaimer Footer */}
      <footer className="mt-10 border-t border-slate-200/80 bg-white py-5 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-4xl px-4">
          纯前端本地生成，所有聊天内容与图片均不上传服务器 · 本工具仅供教学演示、原型设计与娱乐学习使用，请勿用于非法用途
        </div>
      </footer>
    </div>
  );
}

export default App;
