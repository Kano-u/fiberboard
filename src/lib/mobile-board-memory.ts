/** 移动端看板模块宫格页。 */
export const BOARD_PATH = '/dashboard/board';
/** 移动端「AI 问答」页。 */
export const AI_QUERY_PATH = '/dashboard/ai-query';
/** 移动端「我的」页。 */
export const ME_PATH = '/dashboard/me';

const STORAGE_KEY = 'fiberboard:mobile-board-path';

/** 是否在「我的」及其子页面（设置、关于）。 */
export function isMePath(pathname: string): boolean {
  return pathname === ME_PATH || pathname.startsWith(`${ME_PATH}/`);
}

/** 是否在「AI 问答」及其子页面。 */
export function isAiQueryPath(pathname: string): boolean {
  return pathname === AI_QUERY_PATH || pathname.startsWith(`${AI_QUERY_PATH}/`);
}

/** 看板区域：/dashboard 下的页面，但不包含「我的」与「AI 问答」。 */
function isBoardAreaPath(pathname: string): boolean {
  return pathname.startsWith('/dashboard/') && !isMePath(pathname) && !isAiQueryPath(pathname);
}

/** 读取上次停留在看板模块内的路径，无效时返回 null。 */
export function getRememberedBoardPath(): string | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (!value || !isBoardAreaPath(value)) return null;
    return value;
  } catch {
    return null;
  }
}

/** 进入看板区域页面时记录位置（含宫格页本身）。 */
export function rememberBoardPath(pathname: string): void {
  if (!isBoardAreaPath(pathname)) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, pathname);
  } catch {
    // 隐私模式等不可写场景：位置记忆失效但不影响导航
  }
}

/** 从「我的」回到看板时恢复的位置。 */
export function resolveBoardTarget(): string {
  return getRememberedBoardPath() ?? BOARD_PATH;
}
