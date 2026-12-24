export function HeartwoodCrossSectionSvg() {
  return (
    <svg
      viewBox="0 0 960 540"
      className="h-full w-full select-none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="แผนภาพผ่าตัดขวางแอ่งอิกดราซิลและเขาวงกต Heartwood 10 ชั้น"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1021" />
          <stop offset="48%" stopColor="#122136" />
          <stop offset="100%" stopColor="#0c151c" />
        </linearGradient>
        <linearGradient id="canopyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#265947" />
          <stop offset="65%" stopColor="#183b32" />
          <stop offset="100%" stopColor="#0f2521" />
        </linearGradient>
        <linearGradient id="trunkGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2b1b14" />
          <stop offset="22%" stopColor="#462d21" />
          <stop offset="50%" stopColor="#322018" />
          <stop offset="78%" stopColor="#462d21" />
          <stop offset="100%" stopColor="#22150f" />
        </linearGradient>
        <linearGradient id="earthGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d242a" />
          <stop offset="45%" stopColor="#131620" />
          <stop offset="100%" stopColor="#090b12" />
        </linearGradient>
        <radialGradient id="vaultGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#c8a24a" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#090b12" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Background Sky */}
      <rect width="960" height="540" fill="url(#skyGrad)" />

      {/* Subtle Stars */}
      <g fill="#f0dfa8" opacity="0.45">
        <circle cx="90" cy="48" r="1.6" />
        <circle cx="170" cy="92" r="1.2" />
        <circle cx="245" cy="40" r="1.4" />
        <circle cx="715" cy="52" r="1.7" />
        <circle cx="810" cy="88" r="1.3" />
        <circle cx="875" cy="44" r="1.5" />
        <circle cx="640" cy="30" r="1" />
        <circle cx="120" cy="145" r="1.1" />
      </g>

      {/* Distant Basin Cliffs */}
      <path
        d="M0 190 L110 175 L185 245 L285 268 L675 268 L775 230 L850 160 L960 155 L960 320 L0 320 Z"
        fill="#131c29"
        stroke="#27364c"
        strokeWidth="1.5"
      />
      {/* Coastal Waterfall on right cliff */}
      <path d="M815 162 L855 160 L850 286 L806 286 Z" fill="url(#waterGrad)" opacity="0.78" />
      <g stroke="#bae6fd" strokeWidth="1.4" opacity="0.4">
        <line x1="822" y1="168" x2="820" y2="280" />
        <line x1="836" y1="168" x2="834" y2="278" />
        <line x1="846" y1="170" x2="844" y2="282" />
      </g>
      <text x="830" y="148" fill="#7dd3fc" fontSize="11" textAnchor="middle" fontFamily="Noto Sans Thai">
        Sea Waterfall
      </text>

      {/* River & Basin Ground */}
      <rect x="0" y="276" width="960" height="264" fill="url(#earthGrad)" />
      {/* Basin Water Channel */}
      <path d="M40 276 Q220 270 365 282 L365 304 L40 304 Z" fill="url(#waterGrad)" />
      <path d="M595 282 Q740 272 910 278 L910 304 L595 304 Z" fill="url(#waterGrad)" />

      {/* Giant World Tree Trunk */}
      <path
        d="M365 135 Q372 225 320 315 L390 315 L390 465 L570 465 L570 315 L640 315 Q588 225 595 135 Z"
        fill="url(#trunkGrad)"
        stroke="#1b100b"
        strokeWidth="2"
      />
      {/* Bark striations */}
      <g stroke="#24150e" strokeWidth="2" opacity="0.7">
        <line x1="382" y1="145" x2="378" y2="275" />
        <line x1="578" y1="145" x2="582" y2="275" />
        <line x1="358" y1="255" x2="338" y2="310" />
        <line x1="602" y1="255" x2="622" y2="310" />
      </g>

      {/* Giant Canopy Leaves */}
      <ellipse cx="480" cy="100" rx="260" ry="70" fill="url(#canopyGrad)" stroke="#2e735a" strokeWidth="2" />
      <ellipse cx="345" cy="116" rx="125" ry="44" fill="#1d4739" stroke="#368066" strokeWidth="1.5" />
      <ellipse cx="615" cy="114" rx="125" ry="46" fill="#193f34" stroke="#368066" strokeWidth="1.5" />
      <ellipse cx="480" cy="74" rx="165" ry="38" fill="#2e6f56" opacity="0.85" />
      {/* Glowing Canopy Walk bridge + lookout */}
      <path
        d="M335 235 Q365 170 480 120 Q575 100 620 84"
        fill="none"
        stroke="#d4b25a"
        strokeWidth="3"
        strokeDasharray="6 4"
      />
      <rect x="448" y="64" width="64" height="12" rx="2" fill="#593a24" stroke="#e2c878" strokeWidth="1.5" />
      <circle cx="454" cy="60" r="3" fill="#fde047" />
      <circle cx="506" cy="60" r="3" fill="#fde047" />
      <text x="480" y="50" fill="#f0dfa8" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="Noto Sans Thai">
        Canopy Walk &amp; Lookout 6×6
      </text>

      {/* Glowing Roots sweeping underground */}
      <g fill="none" strokeWidth="4" strokeLinecap="round">
        <path d="M350 308 Q255 340 165 395" stroke="#3a261b" />
        <path d="M370 315 Q290 385 215 445" stroke="#3a261b" />
        <path d="M610 308 Q705 345 795 392" stroke="#3a261b" />
        <path d="M590 315 Q680 390 760 448" stroke="#3a261b" />
        <path d="M355 312 Q265 342 185 390" stroke="#5eead4" strokeWidth="1.2" opacity="0.55" />
        <path d="M605 312 Q695 345 775 388" stroke="#5eead4" strokeWidth="1.2" opacity="0.55" />
      </g>

      {/* Rootbank River Town (left bank) */}
      <g>
        {/* Dock */}
        <rect x="115" y="272" width="128" height="8" fill="#6b4429" stroke="#2e1b10" strokeWidth="1.5" />
        <line x1="128" y1="280" x2="128" y2="302" stroke="#4f321e" strokeWidth="4" />
        <line x1="178" y1="280" x2="178" y2="302" stroke="#4f321e" strokeWidth="4" />
        <line x1="226" y1="280" x2="226" y2="302" stroke="#4f321e" strokeWidth="4" />
        {/* Manor/Guild Hall */}
        <rect x="86" y="228" width="76" height="44" fill="#4f392c" stroke="#c8a24a" strokeWidth="1.5" />
        <polygon points="78,228 124,198 170,228" fill="#2c3e3a" stroke="#6ee7b7" strokeWidth="1" />
        {/* Amber Lantern */}
        <circle cx="176" cy="252" r="4" fill="#fbbf24" />
        <circle cx="176" cy="252" r="11" fill="#fbbf24" opacity="0.2" />
        {/* Twin Green Guild Banner */}
        <rect x="206" y="242" width="8" height="18" fill="#10b981" stroke="#f0dfa8" strokeWidth="0.8" />
        <rect x="220" y="242" width="8" height="18" fill="#10b981" stroke="#f0dfa8" strokeWidth="0.8" />
        {/* Small boat */}
        <path d="M248 279 L282 279 L276 286 L254 286 Z" fill="#8b5a34" stroke="#2e1b10" strokeWidth="1" />
        <text x="160" y="190" fill="#a7f3d0" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="Noto Sans Thai">
          เมืองท่า Rootbank
        </text>
      </g>

      {/* Heartwood 10-Floor Cross Section Cutaway */}
      <rect
        x="398"
        y="220"
        width="164"
        height="124"
        rx="6"
        fill="#140f12"
        stroke="#c8a24a"
        strokeWidth="2"
      />
      {/* ชั้น 1-9 (ชั้น 10 คือห้อง Vault ด้านล่าง) ชั้น 7 เป็นโถงราก ไม่มีห้องต่อสู้ */}
      {Array.from({ length: 9 }).map((_, idx) => {
        const y = 232 + idx * 13;
        return (
          <g key={idx}>
            <line
              x1="406"
              y1={y}
              x2="554"
              y2={y}
              stroke={idx % 2 === 0 ? '#5c4132' : '#402c22'}
              strokeWidth="2"
            />
            {/* Trial Spawner room nodes */}
            {idx !== 6 && (
              <rect
                x={440}
                y={y - 9}
                width="26"
                height="7"
                rx="1"
                fill="#4338ca"
                stroke="#818cf8"
                strokeWidth="0.8"
                opacity="0.85"
              />
            )}
          </g>
        );
      })}
      {/* Label */}
      <text x="480" y="212" fill="#f0dfa8" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="Noto Sans Thai">
        Heartwood 10 ชั้น
      </text>

      {/* Hidden 1x2 Bark Piston Door (โคนต้น ชั้น 7) */}
      <line x1="350" y1="310" x2="398" y2="310" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="334" y="288" width="16" height="24" rx="2" fill="#f59e0b" fillOpacity="0.28" stroke="#fbbf24" strokeWidth="1.5" />
      <text x="316" y="304" fill="#fde68a" fontSize="10" textAnchor="end" fontFamily="Noto Sans Thai">
        ประตูลับ 1×2 (ชั้น 7)
      </text>

      {/* 3 Secret Rooms behind Mangrove Roots */}
      <g>
        <rect x="526" y="234" width="28" height="10" rx="2" fill="#065f46" stroke="#34d399" strokeWidth="1.2" />
        <rect x="526" y="273" width="28" height="10" rx="2" fill="#78350f" stroke="#fbbf24" strokeWidth="1.2" />
        <rect x="526" y="325" width="28" height="10" rx="2" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.2" />
      </g>

      {/* ทางลงจากชั้น 9 สู่ห้อง Vault */}
      <line x1="480" y1="344" x2="480" y2="418" stroke="#c8a24a" strokeWidth="2" strokeDasharray="4 4" />

      {/* Underground Root Vault Hall */}
      <ellipse cx="480" cy="452" rx="115" ry="44" fill="url(#vaultGlow)" />
      <rect
        x="394"
        y="418"
        width="172"
        height="68"
        rx="10"
        fill="#121a1a"
        stroke="#e2c878"
        strokeWidth="2.2"
      />
      {/* Vault pedestal */}
      <rect x="462" y="446" width="36" height="24" rx="3" fill="#2c3e3c" stroke="#6ee7b7" strokeWidth="1.8" />
      <circle cx="480" cy="458" r="5" fill="#fde047" />
      <text x="480" y="438" fill="#a7f3d0" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Noto Sans Thai">
        ชั้น 10: Root Vault (คนละ 1 ครั้ง)
      </text>

      {/* Bubble Root Lift */}
      <rect x="406" y="304" width="10" height="128" fill="#0ea5e9" fillOpacity="0.24" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
      <g fill="#bae6fd" opacity="0.8">
        <circle cx="411" cy="420" r="2" />
        <circle cx="410" cy="392" r="2.2" />
        <circle cx="412" cy="364" r="1.8" />
        <circle cx="411" cy="336" r="2.1" />
        <circle cx="411" cy="316" r="2" />
      </g>
      <text x="380" y="458" fill="#7dd3fc" fontSize="10" textAnchor="end" fontFamily="Noto Sans Thai">
        ลิฟต์ฟองอากาศ
      </text>

      {/* Legend strip at bottom */}
      <rect x="18" y="502" width="924" height="26" rx="6" fill="#090b12" fillOpacity="0.82" stroke="#2c334a" strokeWidth="1" />
      <g fontSize="10.5" fill="#d9cfb8" fontFamily="Noto Sans Thai">
        <rect x="34" y="510" width="10" height="10" rx="2" fill="#4338ca" stroke="#818cf8" />
        <text x="50" y="519">ห้อง Trial Spawner ×8 (ดรอป Root Key)</text>
        <rect x="275" y="510" width="10" height="10" rx="2" fill="#065f46" stroke="#34d399" />
        <text x="291" y="519">ห้องลับหลังม่านราก ×3 (Dry / Sap / Subroot)</text>
        <circle cx="566" cy="515" r="5" fill="#fde047" />
        <text x="577" y="519">Root Vault (เปิดได้คนละ 1 ครั้ง)</text>
        <rect x="765" y="510" width="10" height="10" rx="2" fill="#0ea5e9" fillOpacity="0.4" stroke="#38bdf8" />
        <text x="781" y="519">ลิฟต์กลับชั้น 7</text>
      </g>
    </svg>
  );
}

export function ArsSpellbookRealGui() {
  const leftPageGlyphs = [
    { file: 'projectile.png', label: 'Projectile', role: 'Form' },
    { file: 'self.png', label: 'Self', role: 'Form' },
    { file: 'touch.png', label: 'Touch', role: 'Form' },
    { file: 'harm.png', label: 'Harm', role: 'Effect' },
    { file: 'heal.png', label: 'Heal', role: 'Effect' },
    { file: 'break.png', label: 'Break', role: 'Effect' },
    { file: 'light.png', label: 'Light', role: 'Effect' },
    { file: 'leap.png', label: 'Leap', role: 'Effect' },
  ];

  const rightPageGlyphs = [
    { file: 'amplify.png', label: 'Amplify', role: 'Augment' },
    { file: 'aoe.png', label: 'AOE', role: 'Augment' },
    { file: 'extend_time.png', label: 'Extend', role: 'Augment' },
    { file: 'fortune.png', label: 'Fortune', role: 'Augment' },
  ];

  const activeSpell = [
    { file: 'projectile.png', label: 'Projectile' },
    { file: 'harm.png', label: 'Harm' },
    { file: 'amplify.png', label: 'Amplify' },
    null,
    null,
    null,
  ];

  return (
    // ภาพจำลองหน้าต่างในเกม ตัวหนังสือในภาพย่อตามภาพ จึงนับเป็นฉากแบบเดียวกับภาพเคลื่อนไหว
    <div data-scene className="relative h-full w-full overflow-hidden bg-[#120e1c] select-none">
      {/* Subtle dark ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(99,102,241,0.18),transparent_70%)]" />

      {/* Centered real spell book template (290x188) */}
      <div className="relative h-full w-full">
        <img
          src="./assets/gui/ars_nouveau/spell_book_template.png"
          alt="Ars Nouveau Spell Book GUI"
          className="pixelated h-full w-full object-fill"
          draggable={false}
        />

        {/* Right-side real Spell Slot Tabs (10 slots) */}
        <div
          className="absolute flex flex-col justify-between"
          style={{ left: '89.5%', top: '12.5%', width: '8.2%', height: '69%' }}
        >
          {Array.from({ length: 10 }).map((_, idx) => {
            const isSelected = idx === 0;
            return (
              <div
                key={idx}
                className="relative flex items-center justify-center"
                style={{ width: isSelected ? '118%' : '100%', height: '8.5%' }}
              >
                <img
                  src={
                    isSelected
                      ? './assets/gui/ars_nouveau/spell_tab_selected.png'
                      : './assets/gui/ars_nouveau/spell_tab.png'
                  }
                  alt={`Slot ${idx + 1}`}
                  className="pixelated h-full w-full object-fill"
                  draggable={false}
                />
                <span
                  className={`absolute font-mono text-[8px] sm:text-[10px] font-bold drop-shadow-[0_1px_1px_rgba(0,0,0,0.85)] ${
                    isSelected ? 'text-[#2b1d0e]' : 'text-[#f3ead4]'
                  }`}
                >
                  {idx + 1}
                </span>
              </div>
            );
          })}
        </div>

        {/* Left Page: Form & Effect Glyph Grid */}
        <div
          className="absolute"
          style={{ left: '9.5%', top: '12%', width: '37%', height: '50%' }}
        >
          <div className="mb-1 text-[9px] sm:text-[11px] font-bold text-[#4a321e] drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]">
            Form &amp; Effect (คลังคาถา)
          </div>
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {leftPageGlyphs.map((g) => (
              <div
                key={g.label}
                className="flex flex-col items-center gap-0.5"
                title={`${g.label} (${g.role})`}
              >
                <div className="relative flex aspect-[22/20] w-full items-center justify-center">
                  <img
                    src="./assets/gui/ars_nouveau/spell_glyph_slot.png"
                    alt=""
                    className="pixelated absolute inset-0 h-full w-full object-fill"
                    draggable={false}
                  />
                  <img
                    src={`./assets/items/ars_nouveau/glyphs/${g.file}`}
                    alt={g.label}
                    className="pixelated relative z-10 h-[72%] w-[72%] object-contain"
                    draggable={false}
                  />
                </div>
                <span className="max-w-full truncate text-[7px] sm:text-[9px] font-semibold text-[#523923]">
                  {g.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Page: Augment Glyph Grid */}
        <div
          className="absolute"
          style={{ left: '53.5%', top: '12%', width: '34%', height: '50%' }}
        >
          <div className="mb-1 text-[9px] sm:text-[11px] font-bold text-[#4a321e] drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]">
            Augments (เสริมพลัง)
          </div>
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {rightPageGlyphs.map((g) => (
              <div
                key={g.label}
                className="flex flex-col items-center gap-0.5"
                title={`${g.label} (${g.role})`}
              >
                <div className="relative flex aspect-[22/20] w-full items-center justify-center">
                  <img
                    src="./assets/gui/ars_nouveau/spell_glyph_slot.png"
                    alt=""
                    className="pixelated absolute inset-0 h-full w-full object-fill"
                    draggable={false}
                  />
                  <img
                    src={`./assets/items/ars_nouveau/glyphs/${g.file}`}
                    alt={g.label}
                    className="pixelated relative z-10 h-[72%] w-[72%] object-contain"
                    draggable={false}
                  />
                </div>
                <span className="max-w-full truncate text-[7px] sm:text-[9px] font-semibold text-[#523923]">
                  {g.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Active Spell Crafting Strip (real spell_glyph_slot.png) */}
        <div
          className="absolute flex items-center justify-between gap-1 rounded bg-[#2d1f16]/12 px-2 py-1 border border-[#8e6f47]/45"
          style={{ left: '12%', top: '70%', width: '71%', height: '13.5%' }}
        >
          {activeSpell.map((slot, idx) => (
            <div key={idx} className="relative flex h-full flex-1 items-center justify-center">
              <img
                src="./assets/gui/ars_nouveau/spell_glyph_slot.png"
                alt=""
                className="pixelated absolute inset-0 h-full w-full object-contain"
                draggable={false}
              />
              {slot && (
                <img
                  src={`./assets/items/ars_nouveau/glyphs/${slot.file}`}
                  alt={slot.label}
                  className="pixelated relative z-10 h-[68%] w-[68%] object-contain"
                  draggable={false}
                />
              )}
            </div>
          ))}
        </div>

        {/* Bottom Left: Real Spell Name Paper + Mana readout */}
        <div
          className="absolute flex items-center"
          style={{ left: '11.5%', top: '85%', width: '40%', height: '9%' }}
        >
          <img
            src="./assets/gui/ars_nouveau/spell_name_paper.png"
            alt=""
            className="pixelated absolute inset-0 h-full w-full object-fill"
            draggable={false}
          />
          <div className="relative z-10 flex w-full items-center justify-between px-2.5 text-[8px] sm:text-[10px] font-bold text-[#3b2818]">
            <span className="truncate">Bolt Tier 1</span>
            <span className="shrink-0 font-mono text-[#6b21a8]">48/100 MP</span>
          </div>
        </div>

        {/* Bottom Right: Real Create Paper Button */}
        <div
          className="absolute flex items-center justify-center"
          style={{ left: '57%', top: '85%', width: '21%', height: '9%' }}
        >
          <img
            src="./assets/gui/ars_nouveau/create_paper.png"
            alt="Create"
            className="pixelated absolute inset-0 h-full w-full object-fill"
            draggable={false}
          />
          <span className="relative z-10 text-[9px] sm:text-[11px] font-bold tracking-wide text-[#3b2818]">
            Create
          </span>
        </div>
      </div>
    </div>
  );
}
