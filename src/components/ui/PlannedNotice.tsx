import { Clock } from 'lucide-react';

export function PlannedNotice() {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-[10px] border border-amber-400/50 bg-amber-950/30 px-4 py-3 text-sm leading-relaxed text-amber-100"
    >
      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
      <p>ม็อดนี้ยังไม่อยู่ในแพ็ก เปิดเกมตอนนี้จะยังไม่เจอ ข้อมูลเป็นของม็อดต้นฉบับและอาจเปลี่ยนเมื่อทีมเพิ่มเข้าแพ็ก</p>
    </div>
  );
}
