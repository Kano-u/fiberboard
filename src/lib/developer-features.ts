// ============================================================
// 开发者功能清单（客户端 / 服务端共用，唯一真源）
// ============================================================

export const DEVELOPER_FEATURE_KEYS = [
  'kanban',
  'chat',
  'aiChat',
  'forms',
  'reactQuery',
  'icons'
] as const;

export type DeveloperFeature = (typeof DEVELOPER_FEATURE_KEYS)[number];

export interface DeveloperFeatureMeta {
  title: string;
  description: string;
  /** 页面路由前缀；命中该前缀或其子路径即属于此功能。 */
  route: string;
}

export const DEVELOPER_FEATURE_META: Record<DeveloperFeature, DeveloperFeatureMeta> = {
  kanban: {
    title: '任务看板',
    description: '拖拽式任务看板示例',
    route: '/dashboard/kanban'
  },
  chat: {
    title: '消息',
    description: '即时通讯界面示例',
    route: '/dashboard/chat'
  },
  aiChat: {
    title: 'AI 对话',
    description: '脚本化流式对话示例',
    route: '/dashboard/ai-chat'
  },
  forms: {
    title: '表单',
    description: '组件示例中的各类表单',
    route: '/dashboard/forms'
  },
  reactQuery: {
    title: '数据请求示例',
    description: '服务端预取与 React Query 示例',
    route: '/dashboard/react-query'
  },
  icons: {
    title: '图标',
    description: '图标库浏览页',
    route: '/dashboard/elements/icons'
  }
};

export interface DeveloperAccess {
  unlocked: boolean;
  features: DeveloperFeature[];
}

export const EMPTY_DEVELOPER_ACCESS: DeveloperAccess = {
  unlocked: false,
  features: []
};

export function isDeveloperFeature(value: unknown): value is DeveloperFeature {
  return typeof value === 'string' && (DEVELOPER_FEATURE_KEYS as readonly string[]).includes(value);
}
