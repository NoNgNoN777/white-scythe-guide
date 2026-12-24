import { useEffect, useLayoutEffect, useState } from 'react';
import { parseRoute, type Route } from './routes';

const positions = new Map<string, number>();
let entryId = '';
let restoreY: number | undefined;

/** ติดรหัสให้แต่ละรายการในประวัติ ใช้แยกการกดลิงก์ใหม่ออกจากการกดย้อนกลับ */
function enterEntry() {
  const known: string | undefined = history.state?.entryId;
  restoreY = known ? positions.get(known) : undefined;
  entryId = known ?? `${Date.now()}-${Math.random()}`;
  if (!known) history.replaceState({ entryId }, '');
}

/** ใช้ครั้งเดียวใน App */
export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));

  useEffect(() => {
    history.scrollRestoration = 'manual';
    enterEntry();
    const onHashChange = () => {
      positions.set(entryId, window.scrollY);
      enterEntry();
      setRoute(parseRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}

/**
 * เรียกในทุกหน้า (ไม่ใช่ใน App เพราะบางหน้าโหลดทีหลัง)
 * กดย้อนกลับ = อยู่ที่เดิม, ลิงก์ไปส่วนย่อย = เลื่อนไปส่วนนั้น, อื่นๆ = บนสุด
 */
export function useRouteScroll(route: Route) {
  useLayoutEffect(() => {
    if (restoreY !== undefined) {
      window.scrollTo({ top: restoreY, behavior: 'instant' });
      return;
    }
    const section = 'section' in route ? route.section : undefined;
    const target = section ? document.getElementById(section) : null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route]);
}

/** เปลี่ยนลิงก์บนแถบที่อยู่เมื่อสลับขั้นหรือบท โดยไม่เลื่อนจอและไม่เพิ่มประวัติ */
export function replaceHash(hash: string) {
  history.replaceState(history.state, '', hash);
}
