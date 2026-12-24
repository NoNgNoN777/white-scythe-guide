import { useEffect } from 'react';
import type { Route } from './routes';
import { useRouteScroll } from './useRoute';

/** ทุกหน้าเรียกครั้งเดียว: ตั้งชื่อแท็บ และเลื่อนจอให้ถูกที่ */
export function usePage(route: Route, titleTh: string) {
  useRouteScroll(route);
  useEffect(() => {
    document.title = `${titleTh} · White Scythe Magic`;
  }, [titleTh]);
}
