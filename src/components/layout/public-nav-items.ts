import type { NavItem } from "@/types/content";

const ACTIVE_PUBLIC_ROUTES = ["/", "/about", "/repertoire", "/gallery", "/private-events", "/contact"] as const;

const activeRouteOrder = new Map(ACTIVE_PUBLIC_ROUTES.map((href, index) => [href, index]));

export function filterActivePublicNavItems(items: NavItem[]) {
  return items
    .filter((item) => activeRouteOrder.has(item.href))
    .sort((left, right) => {
      const leftOrder = activeRouteOrder.get(left.href) ?? Number.MAX_SAFE_INTEGER;
      const rightOrder = activeRouteOrder.get(right.href) ?? Number.MAX_SAFE_INTEGER;

      return leftOrder - rightOrder;
    });
}
