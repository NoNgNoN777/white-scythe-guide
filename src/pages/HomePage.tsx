import { ChapterExplorer } from '../components/home/ChapterExplorer';
import { HomeHero } from '../components/home/HomeHero';
import { ModList } from '../components/home/ModList';
import { PackChanges } from '../components/home/PackChanges';
import { PlaceHighlights } from '../components/home/PlaceHighlights';
import { Section } from '../components/ui/Section';
import type { Route } from '../lib/routes';
import { usePage } from '../lib/usePage';

export function HomePage({ route }: { route: Route }) {
  usePage(route, 'หน้าแรก');

  return (
    <>
      <HomeHero />

      <div className="wrap py-14 sm:py-16">
        <Section id="start" titleTh="เส้นทางเล่น" leadTh="ลำดับที่แนะนำสำหรับคนเพิ่งเข้าแพ็ก จะเล่นข้ามบทก็ได้">
          <ChapterExplorer route={route} />
        </Section>
      </div>

      <div className="mc-band py-14 sm:py-16">
        <div className="wrap">
          <Section id="mods" titleTh="ม็อด" leadTh="เฉพาะตัวที่เปลี่ยนวิธีเล่น ม็อดเบื้องหลังอย่างตัวช่วยเพิ่มเฟรมเรตไม่ได้อยู่ในนี้">
            <ModList />
          </Section>
        </div>
      </div>

      <div className="wrap space-y-16 pt-14 sm:space-y-20 sm:pt-16">
        <Section
          id="places"
          titleTh="สถานที่น่าไป"
          leadTh="กดภาพเพื่อดูว่าพบที่ไหน ปุ่มมุมภาพคัดลอกคำสั่ง /locate ให้ ใช้ได้เมื่อเป็นแอดมินหรือเปิดสูตรโกง"
        >
          <PlaceHighlights />
        </Section>

        <Section id="pack-changes" titleTh="แพ็กนี้ปรับอะไร" leadTh="ค่าที่ต่างจากม็อดต้นฉบับ ดูตัวเลขเดิมกับตัวเลขใหม่ได้ในหน้าของแต่ละม็อด">
          <PackChanges />
        </Section>
      </div>
    </>
  );
}
