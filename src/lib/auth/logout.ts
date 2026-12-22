/**
 * 退出当前真实账号，清掉会话后回到根路径由游客会话接管。
 * 桌面端账户菜单与移动端「我的」页共用。
 */
export async function logout() {
  try {
    await fetch('/api/auth/logout', { method: 'POST' });
  } finally {
    window.location.href = '/';
  }
}
