import { Fragment } from 'react';
import { CopyButton } from './CopyButton';

/** คำสั่งในเกมพร้อมปุ่มคัดลอก ขึ้นบรรทัดใหม่ได้เฉพาะหลัง : / _ จะได้ไม่ขาดกลางคำ */
export function CommandLine({ command }: { command: string }) {
  const parts = command.match(/[^:/_]+[:/_]?|[:/_]/g) ?? [command];

  return (
    <div className="flex items-stretch gap-2">
      <code className="min-w-0 flex-1 content-center bg-black/60 px-3 py-1.5 font-mono text-sm leading-snug [overflow-wrap:anywhere] text-white">
        {parts.map((part, index) => (
          <Fragment key={index}>
            {part}
            <wbr />
          </Fragment>
        ))}
      </code>
      <CopyButton text={command} />
    </div>
  );
}
