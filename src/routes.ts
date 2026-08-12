export type Route = 'home' | 'financeflow' | 'not-found';

export function normalizePath(pathname: string): string {
  const collapsed = pathname.replace(/\/{2,}/g, '/');
  if (collapsed.length > 1 && collapsed.endsWith('/')) return collapsed.slice(0, -1);
  return collapsed || '/';
}

export function resolveRoute(pathname: string): Route {
  switch (normalizePath(pathname)) {
    case '/':
      return 'home';
    case '/financeflow':
      return 'financeflow';
    default:
      return 'not-found';
  }
}
