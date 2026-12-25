import { PixelIcon } from '../icons/PixelIcon';

export function PlannedNotice() {
  return (
    <div role="note" className="flex items-start gap-3 border-2 border-mc-gold bg-black px-4 py-3 text-base leading-relaxed text-white">
      <PixelIcon name="warn" size={27} className="mt-0.5 text-mc-gold" />
      <p>ม็อดนี้ยังไม่อยู่ในแพ็ก เปิดเกมตอนนี้จะยังไม่เจอ ข้อมูลเป็นของม็อดต้นฉบับและอาจเปลี่ยนเมื่อทีมเพิ่มเข้าแพ็ก</p>
    </div>
  );
}
