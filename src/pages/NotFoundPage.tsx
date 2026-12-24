import { usePage } from '../lib/usePage';
import type { Route } from '../lib/routes';

export function NotFoundPage({ route }: { route: Route }) {
  usePage(route, 'ไม่พบหน้านี้');

  return (
    <div className="rounded-[10px] border border-obsidian-700 bg-obsidian-900 p-8 text-center">
      <h1 className="text-2xl font-bold text-parchment-50">ไม่พบหน้านี้</h1>
      <p className="mt-2 text-sm text-parchment-300">ลิงก์อาจพิมพ์ผิด หรือของชิ้นนั้นยังไม่มีในคู่มือ</p>
      <a
        href="#/"
        className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-gold-400/60 bg-gold-500/15 px-4 text-sm font-semibold text-gold-200 hover:bg-gold-500/25"
      >
        กลับหน้าแรก
      </a>
    </div>
  );
}
