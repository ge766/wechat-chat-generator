import React, { useRef } from 'react';
import { Plus } from 'lucide-react';
import { PRESET_AVATARS } from '../utils/avatars';
import { readFileAsDataUrl } from '../utils/exportImage';

interface AvatarPickerProps {
  label: string;
  value: string;
  onChange: (avatarDataUrl: string) => void;
}

export const AvatarPicker: React.FC<AvatarPickerProps> = ({
  label,
  value,
  onChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onChange(dataUrl);
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div>
      <div className="mb-2 text-xs font-medium text-slate-600">{label}</div>
      <div className="flex flex-wrap items-center gap-2.5">
        {PRESET_AVATARS.map((avatar, idx) => {
          const isSelected = value === avatar;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onChange(avatar)}
              className={`relative h-10 w-10 overflow-hidden rounded-full border-2 transition ${
                isSelected
                  ? 'border-[#07C160] ring-2 ring-[#07C160]/25'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
              title={`预设头像 ${idx + 1}`}
            >
              <img
                src={avatar}
                alt={`预设头像 ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          );
        })}

        {/* Custom Upload Button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#07C160] text-white shadow-sm transition hover:bg-[#06AD56]"
          title="上传本地头像"
        >
          <Plus className="h-5 w-5" />
        </button>

        {/* Show custom preview thumbnail if not one of presets */}
        {!PRESET_AVATARS.includes(value) && value && (
          <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-[#07C160] ring-2 ring-[#07C160]/25">
            <img
              src={value}
              alt="自定义头像"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
        />
      </div>
    </div>
  );
};
