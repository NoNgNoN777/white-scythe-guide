import { PLACE_IMAGES } from '../../data/placeImages';

/** เครดิตของภาพสถานที่ ทุกที่ที่แสดงภาพต้องมี ห้ามวางไว้ข้างในลิงก์อื่น */
export function ImageCredits({ placeIds, className = '' }: { placeIds: string[]; className?: string }) {
  const credits = new Map(
    placeIds.flatMap((id) => {
      const image = PLACE_IMAGES[id];
      return image ? [[image.creditTh, image.creditUrl] as const] : [];
    })
  );
  if (credits.size === 0) return null;

  return (
    <p className={`text-xs leading-relaxed text-parchment-300 ${className}`}>
      ภาพ:{' '}
      {[...credits].map(([name, url], index) => (
        <span key={name}>
          {index > 0 && ', '}
          <a href={url} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-gold-200 hover:underline">
            {name}
          </a>
        </span>
      ))}
    </p>
  );
}
