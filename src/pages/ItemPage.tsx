import { getItem } from '../data/items';
import { findItemPage } from '../lib/relations';
import type { Route } from '../lib/routes';
import { usePage } from '../lib/usePage';
import { NotFoundPage } from './NotFoundPage';

type ItemRoute = Extract<Route, { page: 'item' }>;

export function ItemPage({ route }: { route: ItemRoute }) {
  const found = findItemPage(route.slug, route.itemName);
  if (!found) return <NotFoundPage route={route} />;
  return <ItemName route={route} name={getItem(found.guide.itemId).nameTh} />;
}

function ItemName({ route, name }: { route: ItemRoute; name: string }) {
  usePage(route, name);
  return <h1 className="text-2xl font-bold text-parchment-50">{name}</h1>;
}
