export function ArsSpellbookRealGui() {
  const leftPageGlyphs = [
    { file: 'projectile.png', label: 'Projectile', role: 'Form' },
    { file: 'self.png', label: 'Self', role: 'Form' },
    { file: 'touch.png', label: 'Touch', role: 'Form' },
    { file: 'aoe.png', label: 'AOE', role: 'Augment' },
    { file: 'amplify.png', label: 'Amplify', role: 'Augment' },
    { file: 'extend_time.png', label: 'Extend', role: 'Augment' },
    { file: 'fortune.png', label: 'Fortune', role: 'Augment' },
    { file: 'break.png', label: 'Break', role: 'Effect' },
  ];

  const rightPageGlyphs = [
    { file: 'light.png', label: 'Light', role: 'Effect' },
    { file: 'harm.png', label: 'Harm', role: 'Effect' },
    { file: 'heal.png', label: 'Heal', role: 'Effect' },
    { file: 'leap.png', label: 'Leap', role: 'Effect' },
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

        {/* หน้าซ้าย: เรียง Form, Augment, Effect เหมือนในเกม */}
        <div
          className="absolute"
          style={{ left: '9.5%', top: '12%', width: '37%', height: '50%' }}
        >
          <div className="mb-1 text-[9px] sm:text-[11px] font-bold text-[#4a321e] drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]">
            Form, Augment, Effect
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

        {/* หน้าขวา: Effect ที่ล้นมาจากหน้าซ้าย */}
        <div
          className="absolute"
          style={{ left: '53.5%', top: '12%', width: '34%', height: '50%' }}
        >
          <div className="mb-1 text-[9px] sm:text-[11px] font-bold text-[#4a321e] drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]">
            Effect (ต่อ)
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
