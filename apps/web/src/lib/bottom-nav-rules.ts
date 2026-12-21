const HIDE_EXACT = new Set([
  '/login',
  '/register',
  '/profile/edit',
  '/profile/preferences',
]);

const HIDE_PREFIX = ['/chat/', '/admin'];

export function shouldHideBottomNav(pathname: string): boolean {
  if (HIDE_EXACT.has(pathname)) return true;
  return HIDE_PREFIX.some((prefix) => pathname.startsWith(prefix));
}
