import type { MouseEvent } from 'react';

/** กดลิงก์ที่ตรงกับที่อยู่ปัจจุบันจะไม่เกิด hashchange จึงต้องเลื่อนเอง */
export function scrollIfSameHash(event: MouseEvent<HTMLAnchorElement>, sectionId: string) {
  if (window.location.hash !== event.currentTarget.getAttribute('href')) return;
  event.preventDefault();
  document.getElementById(sectionId)?.scrollIntoView();
}
