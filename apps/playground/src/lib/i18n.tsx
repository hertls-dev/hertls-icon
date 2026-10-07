import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import type { CategoryInfo } from "@/lib/icons";

export type Lang = "zh" | "en";

const LANG_KEY = "hertls-playground-lang";

const en = {
  "nav.icons": "Icons",
  "nav.manage": "Manage categories",
  "nav.toggle": "Toggle {label}",
  "header.meta": "v{version} · {n} icons",
  "category.all": "All icons",
  "category.uncategorized": "Uncategorized",
  "category.other": "{label} · Other",
  "category.otherDesc": "Not listed in any section",
  "count.icons": "{n} icons",
  "count.icon": "{n} icon",
  "theme.toggle": "Toggle dark mode",
  "theme.light": "Light mode",
  "theme.dark": "Dark mode",
  "lang.toggle": "Switch language",
  "lang.switchTo": "切换到中文",
  "lang.short": "中",
  "search.placeholder": "Search icons  ( / )",
  "search.label": "Search icons",
  "weight.label": "Weight",
  "weight.thin": "Thin",
  "weight.light": "Light",
  "weight.regular": "Regular",
  "weight.bold": "Bold",
  "weight.fill": "Fill",
  "weight.duotone": "Duotone",
  "kind.stroke": "stroke",
  "kind.surface": "surface",
  "kind.two-tone": "two-tone",
  "size.label": "Size",
  "cap.label": "Cap",
  "cap.butt": "None",
  "cap.round": "Round",
  "cap.square": "Square",
  "style.label": "Style",
  "style.description": "Applied to every icon in the grid.",
  "style.stroke": "Stroke width",
  "style.strokeReset": "Reset to weight default",
  "style.strokeDefault": "{weight} default: {px}px",
  "style.strokeOverride": "Overrides {weight} default ({px}px)",
  "style.strokeNA": "Fill and duotone are surface geometries; stroke width doesn't apply.",
  "style.primary": "Primary",
  "style.secondary": "Secondary",
  "style.secondaryOpacity": "Secondary opacity",
  "style.mirror": "Mirror",
  "empty.title": "No icons found",
  "empty.description": "Try another keyword or category.",
  "brand.original": "Original",
  "brand.monochrome": "Monochrome",
  "brand.from": "Official mark from ",
  "brand.source": "brand source",
  "brand.guidelines": "usage guidelines",
  "brand.rules": ". Don't recolour or reshape it; monochrome only where the brand allows.",
  "detail.aliases": "Also exported as",
  "detail.copyName": "Name",
  "detail.copyJsx": "Copy JSX",
  "detail.copySvg": "Copy SVG",
  "detail.copyDataUrl": "Copy Data URL",
  "detail.downloadSvg": "Download SVG",
  "detail.downloadPng": "Download PNG",
  "detail.copyComponentName": "Copy component name",
  "detail.moreOptions": "More options for {action}",
  "detail.copied": "Copied!",
  "detail.downloaded": "Downloaded!",
  "detail.exporting": "Exporting…",
  "detail.exportError": "Couldn't complete the action. Please try again.",
  "field.categories": "Categories",
  "field.sections": "{label} · Sections",
  "manager.title": "Manage categories",
  "manager.descBefore": "Changes are validated and saved to ",
  "manager.descAfter": ". Order here is the order in the sidebar.",
  "manager.saveError": "Couldn't save",
  "manager.label": "Label",
  "manager.description": "Description",
  "manager.optional": "Optional",
  "manager.cancel": "Cancel",
  "manager.save": "Save",
  "manager.moveUp": "Move {label} up",
  "manager.moveDown": "Move {label} down",
  "manager.edit": "Edit {label}",
  "manager.delete": "Delete {label}",
  "manager.idInvalid": "Use lowercase letters, numbers and single hyphens, e.g. outdoor-sports.",
  "manager.idTaken": "\"{id}\" already exists.",
  "manager.add": "Add category",
  "manager.deleteTitle": "Delete “{label}”?",
  "manager.deleteUsed": "{n} icon(s) will be removed from this category. The icons themselves are kept.",
  "manager.deleteUnused": "No icons use this category.",
  "manager.deleteConfirm": "Delete",
};

export type MessageKey = keyof typeof en;

const zh: Record<MessageKey, string> = {
  "nav.icons": "图标",
  "nav.manage": "管理分类",
  "nav.toggle": "展开或收起{label}",
  "header.meta": "v{version} · {n} 个图标",
  "category.all": "全部图标",
  "category.uncategorized": "未分类",
  "category.other": "{label} · 其他",
  "category.otherDesc": "未归入任何分组",
  "count.icons": "{n} 个图标",
  "count.icon": "{n} 个图标",
  "theme.toggle": "切换深色模式",
  "theme.light": "浅色模式",
  "theme.dark": "深色模式",
  "lang.toggle": "切换语言",
  "lang.switchTo": "Switch to English",
  "lang.short": "EN",
  "search.placeholder": "搜索图标  ( / )",
  "search.label": "搜索图标",
  "weight.label": "粗细",
  "weight.thin": "极细",
  "weight.light": "细",
  "weight.regular": "常规",
  "weight.bold": "粗",
  "weight.fill": "填充",
  "weight.duotone": "双色",
  "kind.stroke": "线性",
  "kind.surface": "面性",
  "kind.two-tone": "双色",
  "size.label": "尺寸",
  "cap.label": "端点",
  "cap.butt": "无",
  "cap.round": "圆角",
  "cap.square": "方形",
  "style.label": "样式",
  "style.description": "应用到网格中的所有图标。",
  "style.stroke": "描边宽度",
  "style.strokeReset": "恢复该粗细的默认值",
  "style.strokeDefault": "{weight}默认：{px}px",
  "style.strokeOverride": "已覆盖{weight}默认值（{px}px）",
  "style.strokeNA": "填充和双色是面性图形，不适用描边宽度。",
  "style.primary": "主色",
  "style.secondary": "辅色",
  "style.secondaryOpacity": "辅色透明度",
  "style.mirror": "镜像",
  "empty.title": "没有找到图标",
  "empty.description": "换个关键词或分类试试。",
  "brand.original": "原色",
  "brand.monochrome": "单色",
  "brand.from": "官方标志，取自",
  "brand.source": "品牌素材",
  "brand.guidelines": "使用规范",
  "brand.rules": "。请勿改色或变形；仅在品牌允许时使用单色。",
  "detail.aliases": "其他导出名",
  "detail.copyName": "名称",
  "detail.copyJsx": "复制 JSX",
  "detail.copySvg": "复制 SVG",
  "detail.copyDataUrl": "复制 Data URL",
  "detail.downloadSvg": "下载 SVG",
  "detail.downloadPng": "下载 PNG",
  "detail.copyComponentName": "复制组件名称",
  "detail.moreOptions": "{action}的更多选项",
  "detail.copied": "已复制！",
  "detail.downloaded": "已下载！",
  "detail.exporting": "正在导出…",
  "detail.exportError": "操作未完成，请重试。",
  "field.categories": "分类",
  "field.sections": "{label} · 分组",
  "manager.title": "管理分类",
  "manager.descBefore": "修改会经过校验并保存到 ",
  "manager.descAfter": "。这里的顺序就是侧边栏的顺序。",
  "manager.saveError": "保存失败",
  "manager.label": "名称",
  "manager.description": "描述",
  "manager.optional": "选填",
  "manager.cancel": "取消",
  "manager.save": "保存",
  "manager.moveUp": "上移{label}",
  "manager.moveDown": "下移{label}",
  "manager.edit": "编辑{label}",
  "manager.delete": "删除{label}",
  "manager.idInvalid": "只能用小写字母、数字和单个连字符，例如 outdoor-sports。",
  "manager.idTaken": "“{id}”已存在。",
  "manager.add": "添加分类",
  "manager.deleteTitle": "删除“{label}”？",
  "manager.deleteUsed": "{n} 个图标会从这个分类中移除，图标本身会保留。",
  "manager.deleteUnused": "没有图标使用这个分类。",
  "manager.deleteConfirm": "删除",
};

const MESSAGES: Record<Lang, Record<MessageKey, string>> = { en, zh };

/** Top-level labels in the catalog are Chinese and descriptions English; this fills in the other half. */
const TOP_LEVEL: Record<string, { en: string; zhDescription: string }> = {
  system: { en: "System", zhDescription: "导航、操作、状态等界面元素。" },
  sports: { en: "Sports", zhDescription: "体育、健身与户外运动。" },
  home: { en: "Home", zhDescription: "家居、家具与日常生活。" },
  media: { en: "Media", zhDescription: "照片、视频、音频与播放。" },
  devices: {
    en: "Equipment",
    zhDescription: "工业设备、制造、能源、自动化、维护、安全与工业数字化。",
  },
  medical: {
    en: "Medical",
    zhDescription: "医疗、人体、诊断、治疗、药品、康复与公共卫生。",
  },
  transport: {
    en: "Transport",
    zhDescription: "车辆、道路、公共交通、地图导航、航空航海、物流配送与旅行住宿。",
  },
  nature: {
    en: "Nature",
    zhDescription: "地貌、水体、动植物、天气气候、灾害、污染、生态保护与基础天文。",
  },
  logos: { en: "Brand logos", zhDescription: "品牌、产品与公司标志。" },
};

/**
 * Section labels are bilingual ("Navigation 导航与布局") and their descriptions hold the
 * English name ("01 · Navigation"), so each language takes its half and shows the other
 * as the description.
 */
export function localizeCategory(
  category: Pick<CategoryInfo, "id" | "label" | "description" | "parent">,
  lang: Lang,
): { label: string; description?: string } {
  const { id, label, description, parent } = category;
  if (!parent) {
    const top = TOP_LEVEL[id];
    if (!top) return { label, description };
    return lang === "en"
      ? { label: top.en, description }
      : { label, description: top.zhDescription };
  }
  const match = description?.match(/^(\d+) · (.+)$/);
  if (!match || !label.includes(match[2])) return { label, description };
  const [, number, english] = match;
  const chinese = label.replace(english, "").trim() || english;
  return lang === "en"
    ? { label: english, description: chinese === english ? number : `${number} · ${chinese}` }
    : { label: chinese, description: chinese === english ? number : `${number} · ${english}` };
}

function getInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === "zh" || stored === "en") return stored;
  } catch {}
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

interface I18n {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
  categoryLabel: (category: CategoryInfo) => string;
  categoryDescription: (category: CategoryInfo) => string | undefined;
}

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {}
  }, [lang]);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (key, vars) =>
        MESSAGES[lang][key].replace(/\{(\w+)\}/g, (whole, name: string) =>
          vars && name in vars ? String(vars[name]) : whole,
        ),
      categoryLabel: (category) => localizeCategory(category, lang).label,
      categoryDescription: (category) => localizeCategory(category, lang).description,
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside <I18nProvider>");
  return context;
}
