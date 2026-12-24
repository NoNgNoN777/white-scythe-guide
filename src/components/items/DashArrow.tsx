/** ลูกศรเส้นประวิ่ง จอเล็กชี้ลง จอกว้างชี้ขวา */
export function DashArrow() {
  return (
    <svg
      viewBox="0 0 56 18"
      className="h-[18px] w-14 shrink-0 rotate-90 self-center justify-self-center max-sm:my-5 sm:rotate-0"
      fill="none"
      stroke="var(--color-gold-400)"
      strokeWidth="3"
      aria-hidden="true"
    >
      <path className="iso-dash-line" d="M2 9H46" strokeDasharray="8 4" />
      <path d="M43 3l10 6-10 6" />
    </svg>
  );
}
