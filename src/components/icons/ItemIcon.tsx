import type { ItemDef } from '../../types/guide';

interface ItemIconProps {
  item: ItemDef;
  size?: number;
  className?: string;
}

/**
 * Renders a real .png texture (with pixelated scaling) when `item.icon` is defined;
 * otherwise renders a crisp RPG/pixel SVG representation tailored to each item ID.
 */
export function ItemIcon({ item, size = 36, className = '' }: ItemIconProps) {
  if (item.icon) {
    return (
      <img
        src={item.icon}
        alt={item.nameTh}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className={`${item.smoothIcon ? '' : 'pixelated '}select-none object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] ${className}`}
        draggable={false}
      />
    );
  }

  const pixels = renderPixelSvg(item.id);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] ${className}`}
      shapeRendering={pixels ? 'crispEdges' : 'auto'}
      aria-hidden={pixels ? true : undefined}
      role={pixels ? undefined : 'img'}
    >
      {pixels ?? renderInitials(item)}
    </svg>
  );
}

/** ตัวแทนของไอเทมที่ไม่มีภาพ: อักษรย่อ 2 ตัวจากชื่ออังกฤษ */
function renderInitials(item: ItemDef) {
  const words = item.nameEn.split(/\s+/).filter((w) => w && w !== 'of');
  const initials = (
    words.length > 1 ? words[0][0] + words[words.length - 1][0] : words[0].slice(0, 2)
  ).toUpperCase();

  return (
    <>
      <title>{item.nameTh}</title>
      <rect x="1" y="1" width="14" height="14" rx="3" fill="#171c2e" stroke="#c8a24a" />
      <text x="8" y="10.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#f0dfa8">
        {initials}
      </text>
    </>
  );
}

function renderPixelSvg(id: string) {
  switch (id) {
    case 'yggdrasil:yggdrasil_wood':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#3b261d" />
          <rect x="3" y="3" width="10" height="10" fill="#503528" />
          <rect x="4" y="2" width="1" height="12" fill="#2c1b14" />
          <rect x="7" y="2" width="2" height="12" fill="#2e1d15" />
          <rect x="11" y="2" width="1" height="12" fill="#2c1b14" />
          <rect x="5" y="5" width="1" height="4" fill="#6b4a36" />
          <rect x="10" y="7" width="1" height="3" fill="#46a374" />
          <rect x="3" y="4" width="1" height="2" fill="#46a374" />
          <rect x="6" y="10" width="1" height="1" fill="#7be3a9" />
          <rect x="2" y="2" width="12" height="1" fill="#6d4b3a" opacity="0.5" />
        </>
      );
    case 'yggdrasil:yggdrasil_planks':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#4b3224" />
          <rect x="2" y="5" width="12" height="1" fill="#2e1d14" />
          <rect x="2" y="8" width="12" height="1" fill="#2e1d14" />
          <rect x="2" y="11" width="12" height="1" fill="#2e1d14" />
          <rect x="7" y="2" width="1" height="3" fill="#2e1d14" />
          <rect x="10" y="6" width="1" height="2" fill="#2e1d14" />
          <rect x="5" y="9" width="1" height="2" fill="#2e1d14" />
          <rect x="3" y="3" width="3" height="1" fill="#6d4a34" />
          <rect x="4" y="6" width="5" height="1" fill="#6d4a34" />
          <rect x="7" y="9" width="5" height="1" fill="#6d4a34" />
          <rect x="3" y="12" width="6" height="1" fill="#634330" />
        </>
      );
    case 'yggdrasil:yggdrasil_stairs':
      return (
        <>
          <rect x="2" y="10" width="12" height="4" fill="#4b3224" />
          <rect x="2" y="6" width="8" height="4" fill="#593c2b" />
          <rect x="2" y="2" width="4" height="4" fill="#6d4a34" />
          <rect x="2" y="2" width="4" height="1" fill="#825a41" />
          <rect x="6" y="6" width="4" height="1" fill="#77523a" />
          <rect x="10" y="10" width="4" height="1" fill="#6d4a34" />
          <rect x="2" y="9" width="8" height="1" fill="#2e1d14" />
          <rect x="2" y="13" width="12" height="1" fill="#2e1d14" />
          <rect x="6" y="2" width="1" height="4" fill="#2e1d14" />
          <rect x="10" y="6" width="1" height="4" fill="#2e1d14" />
        </>
      );
    case 'yggdrasil:expedition_map':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#8f7245" />
          <rect x="3" y="3" width="10" height="10" fill="#dcc38e" />
          <rect x="4" y="4" width="8" height="8" fill="#ebd6a7" />
          <rect x="5" y="7" width="6" height="2" fill="#5fa8b8" />
          <rect x="7" y="5" width="2" height="6" fill="#4e8c68" />
          <rect x="8" y="6" width="1" height="1" fill="#d94e4e" />
          <rect x="10" y="10" width="2" height="2" fill="#c8a24a" />
        </>
      );
    case 'yggdrasil:root_splitter':
      return (
        <>
          <rect x="3" y="12" width="2" height="2" fill="#593a24" />
          <rect x="5" y="10" width="2" height="2" fill="#6d492d" />
          <rect x="7" y="8" width="2" height="2" fill="#7c5434" />
          <rect x="9" y="6" width="2" height="2" fill="#6d492d" />
          <rect x="6" y="3" width="4" height="2" fill="#9fb8c7" />
          <rect x="8" y="2" width="5" height="3" fill="#c9dce6" />
          <rect x="11" y="4" width="3" height="5" fill="#78d4a0" />
          <rect x="10" y="5" width="2" height="3" fill="#4ba373" />
          <rect x="12" y="2" width="1" height="1" fill="#ffffff" />
        </>
      );
    case 'yggdrasil:boatman_boots':
      return (
        <>
          <rect x="3" y="4" width="4" height="7" fill="#5c3d28" />
          <rect x="2" y="10" width="5" height="3" fill="#3f291a" />
          <rect x="9" y="4" width="4" height="7" fill="#5c3d28" />
          <rect x="9" y="10" width="5" height="3" fill="#3f291a" />
          <rect x="3" y="4" width="4" height="2" fill="#c8a24a" />
          <rect x="9" y="4" width="4" height="2" fill="#c8a24a" />
          <rect x="3" y="9" width="4" height="1" fill="#4f9db8" />
          <rect x="9" y="9" width="4" height="1" fill="#4f9db8" />
        </>
      );
    case 'yggdrasil:sapwood_bow':
      return (
        <>
          <rect x="9" y="2" width="2" height="2" fill="#7a512d" />
          <rect x="7" y="3" width="2" height="2" fill="#9e6d3d" />
          <rect x="5" y="5" width="2" height="6" fill="#8b5d33" />
          <rect x="7" y="11" width="2" height="2" fill="#9e6d3d" />
          <rect x="9" y="12" width="2" height="2" fill="#7a512d" />
          <rect x="11" y="3" width="1" height="10" fill="#e6e0d2" />
          <rect x="6" y="7" width="1" height="2" fill="#f0b64a" />
          <rect x="5" y="6" width="1" height="1" fill="#7be3a9" />
        </>
      );
    case 'ars_nouveau:novice_spell_book':
      return (
        <>
          <rect x="3" y="2" width="10" height="12" fill="#5e2a8c" />
          <rect x="2" y="3" width="1" height="10" fill="#3b175c" />
          <rect x="4" y="3" width="8" height="10" fill="#7c3ab8" />
          <rect x="3" y="2" width="10" height="1" fill="#d4b25a" />
          <rect x="3" y="13" width="10" height="1" fill="#d4b25a" />
          <rect x="12" y="3" width="1" height="10" fill="#ebd6a7" />
          <rect x="6" y="5" width="4" height="4" fill="#c8a24a" />
          <rect x="7" y="6" width="2" height="2" fill="#a8e8ff" />
          <rect x="5" y="10" width="6" height="1" fill="#f0dfa8" />
        </>
      );
    case 'ars_nouveau:source_gem':
      return (
        <>
          <rect x="7" y="2" width="2" height="2" fill="#d8b4fe" />
          <rect x="5" y="4" width="6" height="2" fill="#c084fc" />
          <rect x="4" y="6" width="8" height="4" fill="#9333ea" />
          <rect x="5" y="10" width="6" height="2" fill="#7e22ce" />
          <rect x="7" y="12" width="2" height="2" fill="#581c87" />
          <rect x="6" y="5" width="2" height="3" fill="#f3e8ff" />
          <rect x="8" y="8" width="2" height="2" fill="#e879f9" opacity="0.7" />
        </>
      );
    case 'ars_nouveau:scribes_table':
      return (
        <>
          <rect x="1" y="5" width="14" height="3" fill="#5e2a8c" />
          <rect x="1" y="4" width="14" height="2" fill="#d4b25a" />
          <rect x="3" y="3" width="6" height="2" fill="#efe6cf" />
          <rect x="10" y="3" width="3" height="2" fill="#9333ea" />
          <rect x="2" y="8" width="2" height="6" fill="#4f296e" />
          <rect x="12" y="8" width="2" height="6" fill="#4f296e" />
          <rect x="4" y="9" width="8" height="2" fill="#3a1c52" />
          <rect x="6" y="8" width="4" height="1" fill="#f0dfa8" />
        </>
      );
    case 'ars_nouveau:archwood_planks':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#4c2c66" />
          <rect x="2" y="5" width="12" height="1" fill="#311a45" />
          <rect x="2" y="8" width="12" height="1" fill="#311a45" />
          <rect x="2" y="11" width="12" height="1" fill="#311a45" />
          <rect x="6" y="2" width="1" height="3" fill="#311a45" />
          <rect x="10" y="6" width="1" height="2" fill="#311a45" />
          <rect x="3" y="3" width="2" height="1" fill="#6f4394" />
          <rect x="4" y="6" width="5" height="1" fill="#6f4394" />
          <rect x="6" y="9" width="5" height="1" fill="#6f4394" />
        </>
      );
    case 'ars_nouveau:archwood_slab':
      return (
        <>
          <rect x="2" y="8" width="12" height="5" fill="#4c2c66" />
          <rect x="2" y="8" width="12" height="1" fill="#7c4ca3" />
          <rect x="2" y="12" width="12" height="1" fill="#2c163f" />
          <rect x="7" y="9" width="1" height="3" fill="#311a45" />
          <rect x="3" y="10" width="3" height="1" fill="#6f4394" />
        </>
      );
    case 'ars_nouveau:imbuement_chamber':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#4d2b66" />
          <rect x="3" y="3" width="10" height="10" fill="#241333" />
          <rect x="2" y="2" width="12" height="2" fill="#d4b25a" />
          <rect x="2" y="12" width="12" height="2" fill="#d4b25a" />
          <rect x="2" y="2" width="2" height="12" fill="#b8933c" />
          <rect x="12" y="2" width="2" height="12" fill="#b8933c" />
          <rect x="6" y="6" width="4" height="4" fill="#c084fc" />
          <rect x="7" y="5" width="2" height="6" fill="#f3e8ff" opacity="0.65" />
        </>
      );
    case 'ars_nouveau:source_jar':
      return (
        <>
          <rect x="4" y="2" width="8" height="2" fill="#6d4394" />
          <rect x="5" y="1" width="6" height="1" fill="#d4b25a" />
          <rect x="3" y="4" width="10" height="9" fill="#38bdf8" opacity="0.28" />
          <rect x="4" y="7" width="8" height="6" fill="#a855f7" />
          <rect x="4" y="7" width="8" height="1" fill="#f0abfc" />
          <rect x="3" y="4" width="1" height="9" fill="#e2e8f0" opacity="0.65" />
          <rect x="12" y="4" width="1" height="9" fill="#cbd5e1" opacity="0.45" />
          <rect x="3" y="13" width="10" height="2" fill="#5b347a" />
        </>
      );
    case 'ars_nouveau:enchanting_apparatus':
      return (
        <>
          <rect x="3" y="3" width="10" height="10" fill="#1e1b29" />
          <rect x="2" y="2" width="4" height="4" fill="#d4b25a" />
          <rect x="10" y="2" width="4" height="4" fill="#d4b25a" />
          <rect x="2" y="10" width="4" height="4" fill="#d4b25a" />
          <rect x="10" y="10" width="4" height="4" fill="#d4b25a" />
          <rect x="6" y="6" width="4" height="4" fill="#818cf8" />
          <rect x="7" y="7" width="2" height="2" fill="#e0e7ff" />
        </>
      );
    case 'ars_nouveau:arcane_core':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#3b264f" />
          <rect x="2" y="2" width="12" height="2" fill="#c8a24a" />
          <rect x="2" y="12" width="12" height="2" fill="#9f7c2e" />
          <rect x="4" y="6" width="8" height="4" fill="#7c3aed" />
          <rect x="5" y="7" width="6" height="2" fill="#ddd6fe" />
          <rect x="7" y="4" width="2" height="8" fill="#c084fc" opacity="0.65" />
        </>
      );
    case 'minecraft:book':
      return (
        <>
          <rect x="3" y="2" width="10" height="12" fill="#7c3f23" />
          <rect x="4" y="3" width="8" height="10" fill="#9c512d" />
          <rect x="11" y="3" width="2" height="10" fill="#f0e6d2" />
          <rect x="3" y="3" width="1" height="10" fill="#592a15" />
          <rect x="5" y="5" width="4" height="1" fill="#d4b25a" />
          <rect x="5" y="7" width="4" height="1" fill="#d4b25a" opacity="0.65" />
        </>
      );
    case 'minecraft:iron_sword':
      return (
        <>
          <rect x="3" y="11" width="2" height="2" fill="#5c3d28" />
          <rect x="4" y="10" width="2" height="2" fill="#7a5132" />
          <rect x="4" y="8" width="5" height="2" fill="#94a3b8" />
          <rect x="6" y="6" width="2" height="2" fill="#e2e8f0" />
          <rect x="8" y="4" width="2" height="2" fill="#f1f5f9" />
          <rect x="10" y="2" width="3" height="3" fill="#e2e8f0" />
          <rect x="12" y="2" width="1" height="1" fill="#ffffff" />
          <rect x="3" y="13" width="1" height="1" fill="#3d2817" />
        </>
      );
    case 'minecraft:iron_pickaxe':
      return (
        <>
          <rect x="3" y="11" width="2" height="2" fill="#5c3d28" />
          <rect x="5" y="9" width="2" height="2" fill="#7a5132" />
          <rect x="7" y="7" width="2" height="2" fill="#7a5132" />
          <rect x="9" y="5" width="2" height="2" fill="#94a3b8" />
          <rect x="5" y="3" width="6" height="2" fill="#cbd5e1" />
          <rect x="10" y="4" width="2" height="6" fill="#cbd5e1" />
          <rect x="11" y="5" width="2" height="5" fill="#94a3b8" />
          <rect x="6" y="2" width="4" height="1" fill="#f1f5f9" />
        </>
      );
    case 'minecraft:iron_axe':
      return (
        <>
          <rect x="3" y="11" width="2" height="2" fill="#5c3d28" />
          <rect x="5" y="9" width="2" height="2" fill="#7a5132" />
          <rect x="7" y="7" width="2" height="2" fill="#7a5132" />
          <rect x="8" y="3" width="4" height="5" fill="#cbd5e1" />
          <rect x="10" y="2" width="3" height="3" fill="#f1f5f9" />
          <rect x="11" y="5" width="2" height="3" fill="#94a3b8" />
          <rect x="7" y="4" width="2" height="2" fill="#e2e8f0" />
        </>
      );
    case 'minecraft:iron_shovel':
      return (
        <>
          <rect x="3" y="11" width="2" height="2" fill="#5c3d28" />
          <rect x="5" y="9" width="2" height="2" fill="#7a5132" />
          <rect x="7" y="7" width="2" height="2" fill="#7a5132" />
          <rect x="8" y="4" width="4" height="4" fill="#cbd5e1" />
          <rect x="9" y="2" width="4" height="3" fill="#e2e8f0" />
          <rect x="11" y="2" width="2" height="1" fill="#ffffff" />
          <rect x="8" y="6" width="2" height="2" fill="#94a3b8" />
        </>
      );
    case 'minecraft:amethyst_shard':
      return (
        <>
          <rect x="7" y="2" width="2" height="3" fill="#e9d5ff" />
          <rect x="6" y="5" width="4" height="4" fill="#c084fc" />
          <rect x="5" y="9" width="6" height="3" fill="#9333ea" />
          <rect x="6" y="12" width="4" height="2" fill="#6b21a8" />
          <rect x="7" y="5" width="1" height="4" fill="#ffffff" opacity="0.8" />
        </>
      );
    case 'minecraft:gold_nugget':
      return (
        <>
          <rect x="6" y="4" width="4" height="2" fill="#fde047" />
          <rect x="5" y="6" width="6" height="4" fill="#eab308" />
          <rect x="6" y="10" width="4" height="2" fill="#a16207" />
          <rect x="6" y="6" width="2" height="2" fill="#fef08a" />
        </>
      );
    case 'minecraft:stick':
      return (
        <>
          <rect x="3" y="11" width="2" height="2" fill="#5c3d28" />
          <rect x="5" y="9" width="2" height="2" fill="#7a5132" />
          <rect x="7" y="7" width="2" height="2" fill="#8b5e3c" />
          <rect x="9" y="5" width="2" height="2" fill="#7a5132" />
          <rect x="11" y="3" width="2" height="2" fill="#a37048" />
        </>
      );
    default:
      return null;
  }
}
