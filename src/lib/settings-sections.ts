/** 设置分区（桌面弹窗与移动端设置页共用）。 */
export const SETTINGS_SECTIONS = ['theme', 'ai', 'manage', 'developer'] as const;
export type SettingsPageSection = (typeof SETTINGS_SECTIONS)[number];
