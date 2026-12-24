export function Breadcrumb({ items }: { items: { labelTh: string; href?: string }[] }) {
  return (
    <nav aria-label="ตำแหน่งในเว็บ">
      <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-parchment-300">
        {items.map((item, index) => (
          <li key={item.labelTh} className="flex items-center gap-x-1.5">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <a href={item.href} className="inline-flex min-h-8 items-center text-gold-300 hover:underline">
                {item.labelTh}
              </a>
            ) : (
              <span aria-current={index === items.length - 1 ? 'page' : undefined}>{item.labelTh}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
