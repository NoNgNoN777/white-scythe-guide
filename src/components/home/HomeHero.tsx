import { useState } from 'react';
import { PLACE_IMAGES } from '../../data/placeImages';
import { scrollIfSameHash } from '../../lib/jump';
import type { HomeSection } from '../../lib/routes';
import { ImageSource } from '../ui/ImageCredits';

/** ปุ่มเรียงแบบหน้าเปิดเกม: สามปุ่มยาว แล้วสองปุ่มครึ่ง */
const LINKS: { href: string; section: HomeSection; titleTh: string; wide?: boolean }[] = [
  { href: '#/chapter/start', section: 'start', titleTh: 'เริ่มเล่น', wide: true },
  { href: '#/chapter/install', section: 'start', titleTh: 'ติดตั้งแพ็ก', wide: true },
  { href: '#/mods', section: 'mods', titleTh: 'ม็อด', wide: true },
  { href: '#/places', section: 'places', titleTh: 'สถานที่น่าไป' },
  { href: '#/pack-changes', section: 'pack-changes', titleTh: 'แพ็กนี้ปรับอะไร' },
];

/** ข้อความสุ่มข้างชื่อ ทุกข้อมาจากเนื้อหาในคู่มือ */
const SPLASHES = ['พกเรือไปด้วย!', 'ระวังทรายดูด!', 'กุญแจคนละดอก!', 'ต้นไม้โลกติดไฟได้!', 'ห่อพายไปลงถ้ำ!'];

const PHOTO = PLACE_IMAGES['terralith:fortified_village'];

export function HomeHero() {
  const [splash] = useState(() => SPLASHES[Math.floor(Math.random() * SPLASHES.length)]);

  return (
    <header className="title-screen">
      <img
        src="./assets/title/fortified_village-1920.webp"
        srcSet="./assets/title/fortified_village-1100.webp 1100w, ./assets/title/fortified_village-1920.webp 1920w"
        sizes="(min-width: 1024px) 122vw, 190vw"
        alt=""
        fetchPriority="high"
        className="title-photo"
      />

      <div className="wrap flex flex-1 flex-col justify-between gap-10 pt-9 pb-7 sm:pt-12">
        <div className="relative w-fit">
          <h1 className="title-name">
            White Scythe <br className="lg:hidden" />
            Magic
          </h1>
          <p className="head mt-4 text-xl text-white sm:text-2xl">คู่มือแพ็กภาษาไทย เล่นด้วยกัน 2–6 คน</p>
          <p
            aria-hidden="true"
            className="title-splash right-0 bottom-16 text-lg sm:-right-6 sm:text-xl lg:-right-14 lg:bottom-1 lg:text-2xl"
          >
            {splash}
          </p>
        </div>

        <nav aria-label="ทางลัด" className="grid w-full max-w-md grid-cols-2 gap-2">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => scrollIfSameHash(event, link.section)}
              className={`mc-btn text-lg ${link.wide ? 'col-span-2' : ''}`}
            >
              {link.titleTh}
            </a>
          ))}
        </nav>
      </div>

      <div className="bg-black/55 py-1.5 text-sm text-white">
        <p className="wrap flex flex-wrap justify-between gap-x-6">
          <span>Minecraft 1.21.1 · NeoForge</span>
          <span>
            หมู่บ้านมีกำแพงใน Terralith ภาพโดย{' '}
            <a href={PHOTO.creditUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-gold-200">
              {PHOTO.author}
            </a>{' '}
            <ImageSource image={PHOTO} />
          </span>
        </p>
      </div>
    </header>
  );
}
