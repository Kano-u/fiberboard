import type { Locale } from './config';
import dataEn from './data-en.json';
import deMessages from './messages/de.json';
import enMessages from './messages/en.json';
import frMessages from './messages/fr.json';
import jaMessages from './messages/ja.json';
import zhMessages from './messages/zh.json';

type MessageCatalog = Record<string, string>;
type LocaleCatalog = Record<Locale, MessageCatalog>;

const CATALOGS = {
  zh: zhMessages,
  en: enMessages,
  ja: jaMessages,
  de: deMessages,
  fr: frMessages
} as const satisfies LocaleCatalog;

const DATA_EN = dataEn as MessageCatalog;

/**
 * 词典解析。
 * 中、日界面沿用各自词典；英文、德文、法文界面的纤维与标准数据字段统一用英文，
 * 因此这三类界面在各自 UI 词典之后叠加英文数据词典。
 */
export function getMessages(locale: Locale): MessageCatalog {
  const catalog = CATALOGS[locale] as MessageCatalog;
  if (locale === 'zh' || locale === 'ja') return catalog;
  return { ...catalog, ...DATA_EN };
}
