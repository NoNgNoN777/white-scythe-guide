import { lazy, Suspense, type ComponentType } from 'react';
import type { SceneId } from '../../types/guide';

/** ฉากโหลดแยกทีละไฟล์ หน้าไอเทมจะได้ไม่ต้องโหลดครบทั้ง 6 ฉาก */
const SCENES: Record<SceneId, ComponentType> = {
  'imbuement-chamber': lazy(() =>
    import('./ImbuementChamberDiorama').then((m) => ({ default: m.ImbuementChamberDiorama }))
  ),
  'source-network': lazy(() =>
    import('./SourceNetworkDiorama').then((m) => ({ default: m.SourceNetworkDiorama }))
  ),
  'enchanting-apparatus': lazy(() =>
    import('./EnchantingApparatusAnimator').then((m) => ({ default: m.EnchantingApparatusAnimator }))
  ),
  'storage-lectern': lazy(() =>
    import('./StorageLecternDiorama').then((m) => ({ default: m.StorageLecternDiorama }))
  ),
  'rootbank-dock': lazy(() =>
    import('./RootbankDockDiorama').then((m) => ({ default: m.RootbankDockDiorama }))
  ),
  'heartwood-door': lazy(() =>
    import('./HeartwoodDoorDiorama').then((m) => ({ default: m.HeartwoodDoorDiorama }))
  ),
  'root-vault': lazy(() =>
    import('./RootVaultDiorama').then((m) => ({ default: m.RootVaultDiorama }))
  ),
};

export function SceneView({ sceneId }: { sceneId: SceneId }) {
  const Scene = SCENES[sceneId];
  return (
    <div data-scene className="min-w-0">
      <Suspense
        fallback={
          <div className="flex min-h-[360px] items-center justify-center text-sm text-parchment-300">
            กำลังเปิดภาพเคลื่อนไหว...
          </div>
        }
      >
        <Scene />
      </Suspense>
    </div>
  );
}
