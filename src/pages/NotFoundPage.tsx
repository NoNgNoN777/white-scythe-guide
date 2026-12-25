import { usePage } from '../lib/usePage';
import type { Route } from '../lib/routes';

export function NotFoundPage({ route }: { route: Route }) {
  usePage(route, 'ไม่พบหน้านี้');

  return (
    <div className="py-24 text-center">
      <h1 className="head text-4xl text-white">ไม่พบหน้านี้</h1>
      <p className="mt-3 text-lg text-parchment-200">ลิงก์อาจพิมพ์ผิด หรือของชิ้นนั้นยังไม่มีในคู่มือ</p>
      <a href="#/" className="mc-btn mt-8 min-w-64">
        กลับหน้าแรก
      </a>
    </div>
  );
}
