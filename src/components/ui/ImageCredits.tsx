import type { PlaceImage } from '../../data/placeImages';

export interface CreditedImage {
  /** ชื่อที่ผู้อ่านเห็นคู่กับภาพ */
  labelTh: string;
  image: PlaceImage;
}

/** ที่มา สัญญาอนุญาต และสิ่งที่ดัดแปลง ต่อท้ายชื่อเจ้าของภาพ */
export function ImageSource({ image: { sourceTh, license } }: { image: PlaceImage }) {
  return (
    <>
      จาก {sourceTh}
      {license && (
        <>
          ,{' '}
          <a href={license.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-gold-200">
            {license.name}
          </a>{' '}
          ({license.changesTh})
        </>
      )}
    </>
  );
}

/** เครดิตของภาพสถานที่ ครบทุกภาพและลิงก์ไปหน้าของภาพนั้น ห้ามวางไว้ข้างในลิงก์อื่น */
export function ImageCredits({ images, className = '' }: { images: CreditedImage[]; className?: string }) {
  if (images.length === 0) return null;
  // ภาพจากที่เดียวกันรวมเป็นกลุ่มเดียว บอกที่มาครั้งเดียว
  const sources = [...new Map(images.map(({ image }) => [image.sourceTh, image])).values()];

  return (
    <p className={`text-xs leading-relaxed text-parchment-300 ${className}`}>
      ภาพ:{' '}
      {sources.map((source, index) => (
        <span key={source.sourceTh}>
          {index > 0 && ' · '}
          {images
            .filter(({ image }) => image.sourceTh === source.sourceTh)
            .map(({ labelTh, image }, i) => (
              <span key={image.src}>
                {i > 0 && ', '}
                <a href={image.creditUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-gold-200">
                  {labelTh}
                </a>{' '}
                ({image.author})
              </span>
            ))}{' '}
          <ImageSource image={source} />
        </span>
      ))}
    </p>
  );
}
