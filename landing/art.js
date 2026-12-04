/* Original cartoon-style 2D illustrations for the onboarding prototype (Sunrise palette). */
window.ART = (() => {
  const C = {
    out: '#5A3624', halo: '#FDF0E3', sunA: '#FBD9B5', sun: '#F9C99A', sunB: '#F4A259', orange: '#E8703F',
    terra: '#D9683A', terraD: '#B8532C', hill1: '#FBE3CB', hill2: '#F7CFAA', hill3: '#EFB78C',
    robe: '#FFFFFF', robeS: '#F2E7DB', hair: '#8A5532', hairD: '#6B3F24', skin: '#F6CCA6', skinS: '#E8B48C',
    blush: '#F4998A', mouth: '#A8432F', wool: '#FFFFFF', woolS: '#F1E7DC', lambFace: '#FDE9DA', ear: '#F6C3B2',
    hoof: '#6B4A3A', phone: '#3A3247', glow: '#BEE3FF',
  };
  const O = `stroke="${C.out}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  let uid = 0;
  const svg = (vb, w, body, fade) => {
    const id = 'c' + (++uid);
    const [, , W, H] = vb.split(' ').map(Number);
    const mask = fade ? `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="${fade[0]}" stop-color="#fff"/><stop offset="${fade[1]}" stop-color="#000"/></linearGradient>
      <mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#${id}f)"/></mask>` : '';
    return `<svg viewBox="${vb}" width="${w}" xmlns="http://www.w3.org/2000/svg" style="display:block;overflow:visible">
      <defs>${mask}</defs><g ${fade ? `mask="url(#${id}m)"` : ''}>${body(id)}</g></svg>`;
  };
  const circles = (list, fill, grow = 0, extra = '') =>
    list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + grow}" fill="${fill}" ${extra}/>`).join('');

  /* fluffy cloud with a clean cartoon outline: outline layer, fill, soft top highlight */
  const cloud = list => circles(list, C.out, 3) + circles(list.map(([x, y, r]) => [x, y, r]), C.woolS)
    + circles(list.map(([x, y, r]) => [x - 1, y - 3, r - 3]), C.wool);

  /* ---------- characters (local coords) ---------- */
  const eyes = (dx = 0, dy = 0, size = 1, happy = false) => happy
    ? `<path d="M${-17 + dx} ${3 + dy} q5 -6 10 0 M${7 + dx} ${3 + dy} q5 -6 10 0" stroke="${C.out}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : [-12, 12].map(x => `<ellipse cx="${x + dx}" cy="${2 + dy}" rx="${4.2 * size}" ry="${5.4 * size}" fill="${C.out}"/>
        <circle cx="${x + dx + 1.6}" cy="${dy}" r="${1.6 * size}" fill="#fff"/>`).join('');

  /* Jesus in the Bible Gym style: chibi proportions, big kind eyes, curly hair and beard, maroon mantle.
     Head center at (0,0); feet around y=200. pose: 'hug' (holds a lamb) or 'reach' (arm out to the left). */
  const J = { out: '#5C1218', skin: '#DA9781', skinS: '#C27C67', hair: '#5E3325', hairD: '#45231A', hairL: '#7E4A35',
    iris: '#471617', mantle: '#863231', mantleD: '#6C2429', tunic: '#FAE4D1', tunicS: '#E7C2A8', sandal: '#8E6169', blush: '#E0806E' };
  const JO = `stroke="${J.out}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const blob = (list, fill) => circles(list, J.out, 3) + circles(list, fill);
  const hand = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">
      <ellipse cx="-9" cy="-5" rx="4.5" ry="7.5" fill="${J.skin}" ${JO} transform="rotate(-30 -9 -5)"/>
      <ellipse cx="0" cy="0" rx="12" ry="9.5" fill="${J.skin}" ${JO}/>
      <path d="M3 -7 l0 5 M8 -5 l0 4" stroke="${J.out}" stroke-width="2" stroke-linecap="round"/></g>`;
  const jesus = ({ pose, look = 0, lamb = '', sad = false }) => {
    const armsBack = pose === 'reach'
      ? `<path d="M36 82 C58 90 74 112 82 134 L62 146 C54 128 46 114 32 106Z" fill="${J.mantle}" ${JO}/>${hand(74, 146, 20)}` : '';
    const armsFront = pose === 'reach'
      ? `<path d="M-36 82 C-62 86 -90 98 -108 110 L-98 130 C-82 120 -62 112 -38 110Z" fill="${J.mantle}" ${JO}/>
         <path d="M-100 112 L-92 128" stroke="${J.mantleD}" stroke-width="3" stroke-linecap="round"/>${hand(-110, 120, 160)}`
      : `<path d="M-44 84 C-74 108 -78 150 -54 166 C-34 178 -4 174 12 166 L6 150 C-10 156 -34 154 -42 144 C-50 130 -48 110 -36 98Z" fill="${J.mantle}" ${JO}/>
         ${hand(14, 158, 200)}
         <path d="M44 84 C70 102 74 130 56 146 L38 136 C48 124 46 110 36 100Z" fill="${J.mantle}" ${JO}/>
         ${hand(42, 140, 210)}`;
    const ex = look * .6;
    return `
      <ellipse cx="-20" cy="200" rx="16" ry="6" fill="${J.sandal}" ${JO}/><ellipse cx="20" cy="200" rx="16" ry="6" fill="${J.sandal}" ${JO}/>
      <ellipse cx="-20" cy="194" rx="13" ry="8" fill="${J.skin}" ${JO}/><ellipse cx="20" cy="194" rx="13" ry="8" fill="${J.skin}" ${JO}/>
      <path d="M-31 192 q11 6 22 0 M9 192 q11 6 22 0" stroke="${J.sandal}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${armsBack}
      <path d="M-40 78 C-48 120 -56 160 -60 186 C-30 194 30 194 60 186 C56 160 48 120 40 78Z" fill="${J.tunic}" ${JO}/>
      <path d="M8 118 C14 140 12 162 6 184 M-14 150 C-12 162 -14 174 -18 184" stroke="${J.tunicS}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-46 76 C-34 70 -24 74 -20 82 C-26 120 -30 160 -28 190 C-40 190 -54 188 -64 184 C-60 150 -56 110 -46 76Z" fill="${J.mantle}" ${JO}/>
      <path d="M46 76 C34 70 24 74 20 82 C26 120 30 160 28 190 C40 190 54 188 64 184 C60 150 56 110 46 76Z" fill="${J.mantle}" ${JO}/>
      <path d="M-34 96 C-38 130 -40 160 -40 184 M50 110 C54 140 56 164 56 182" stroke="${J.mantleD}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${lamb}
      ${armsFront}
      ${blob([[-54, -52, 20], [-36, -70, 20], [-12, -80, 21], [14, -80, 21], [38, -70, 20], [56, -50, 20], [65, -26, 18], [66, 0, 17], [62, 22, 15], [-65, -26, 18], [-66, 0, 17], [-62, 22, 15], [0, -28, 54]], J.hair)}
      ${circles([[-56, 4, 12], [56, 4, 12]], J.hairD)}
      <circle cx="-50" cy="18" r="10" fill="${J.skin}" ${JO}/><circle cx="50" cy="18" r="10" fill="${J.skin}" ${JO}/>
      <path d="M-53 14 q5 4 0 8 M53 14 q-5 4 0 8" stroke="${J.skinS}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="6" rx="49" ry="51" fill="${J.skin}" ${JO}/>
      ${blob([[-36, -40, 15], [-16, -48, 18], [8, -50, 18], [28, -44, 15], [42, -32, 11]], J.hair)}
      <path d="M-34 -78 q10 -8 22 -4 M14 -88 q12 -4 22 4 M-60 -40 q2 -10 10 -16" stroke="${J.hairL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      ${sad
        ? `<path d="M-38 -12 Q-24 -15 -10 -27 Q-21 -19 -38 -12Z M38 -12 Q24 -15 10 -27 Q21 -19 38 -12Z" fill="${J.hair}" ${JO} stroke-width="2.4"/>`
        : `<path d="M-38 -12 Q-26 -24 -10 -17 Q-24 -18 -38 -12Z M38 -12 Q26 -24 10 -17 Q24 -18 38 -12Z" fill="${J.hair}" ${JO} stroke-width="2.4"/>`}
      ${[-22, 22].map(x => `<circle cx="${x}" cy="8" r="17" fill="#fff" ${JO}/>
        <circle cx="${x + ex}" cy="10" r="13.5" fill="${J.iris}"/>
        <circle cx="${x + ex + 4.5}" cy="4.5" r="5.4" fill="#fff"/><circle cx="${x + ex - 5}" cy="15.5" r="2.4" fill="#fff"/>`).join('')}
      <circle cx="-36" cy="30" r="7" fill="${J.blush}" opacity=".45"/><circle cx="36" cy="30" r="7" fill="${J.blush}" opacity=".45"/>
      ${blob([[-45, 36, 11], [-41, 54, 15], [-24, 70, 18], [0, 78, 20], [24, 70, 18], [41, 54, 15], [45, 36, 11], [0, 56, 24], [-22, 52, 18], [22, 52, 18]], J.hair)}
      <path d="M-32 62 q4 6 10 4 M20 70 q6 2 10 -4 M-6 88 q5 4 11 1 M34 44 q4 4 2 10 M-38 40 q-3 5 0 10" stroke="${J.hairD}" stroke-width="3" fill="none" stroke-linecap="round"/>
            ${sad
        ? `<path d="M-8 51 Q2 42 12 51 Q2 48 -8 51Z" fill="#7A2E2B" ${JO} stroke-width="2.4"/>`
        : `<path d="M-12 43 Q1 57 15 41 Q2 47 -12 43Z" fill="#fff" ${JO} stroke-width="2.5"/>`}
      <path d="M-4 10 C-3 18 -1 21 -6 25 C-2 30 6 30 9 26" fill="none" stroke="${J.out}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-4 26 C0 29 5 29 8 26 C6 21 0 20 -4 26Z" fill="${J.skinS}" opacity=".6"/>`;
  };

  /* lamb head, centered at (0,0) */
  const lambHead = ({ happy = false, look = 0, lookY = 0, mouth = 'smile' } = {}) => `
    <ellipse cx="-23" cy="-2" rx="13" ry="6.5" fill="${C.ear}" ${O} transform="rotate(-28 -23 -2)"/>
    <ellipse cx="23" cy="-2" rx="13" ry="6.5" fill="${C.ear}" ${O} transform="rotate(28 23 -2)"/>
    <ellipse cx="0" cy="4" rx="20" ry="19" fill="${C.lambFace}" ${O}/>
    ${cloud([[-9, -14, 8], [1, -18, 9], [11, -13, 8]])}
    ${happy
      ? `<path d="M-12 4 q4 -5 8 0 M4 4 q4 -5 8 0" stroke="${C.out}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`
      : [-7, 7].map(x => `<ellipse cx="${x + look}" cy="${4 + lookY}" rx="3.6" ry="4.6" fill="${C.out}"/><circle cx="${x + look + 1.3}" cy="${2.4 + lookY}" r="1.3" fill="#fff"/>`).join('')}
    <circle cx="-13" cy="12" r="4" fill="${C.blush}" opacity=".6"/><circle cx="13" cy="12" r="4" fill="${C.blush}" opacity=".6"/>
    <ellipse cx="0" cy="11" rx="2.6" ry="1.8" fill="${C.out}"/>
    ${mouth === 'smile' ? `<path d="M-4.5 14.5 Q0 19 4.5 14.5" stroke="${C.out}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
      : `<path d="M-3.5 16 L3.5 16" stroke="${C.out}" stroke-width="2.2" stroke-linecap="round"/>`}`;

  const lambBody = [[-34, 4, 20], [-20, -12, 22], [2, -18, 22], [24, -10, 20], [36, 8, 18], [20, 22, 20], [-2, 26, 20], [-24, 22, 18], [0, 4, 26]];

  /* ---------- 1. the sheep is glued to a phone, Jesus calls it back ---------- */
  const walk = svg('0 0 320 340', 330, () => `
    <circle cx="166" cy="190" r="150" fill="${C.halo}"/>
    <circle cx="238" cy="118" r="52" fill="${C.sunA}"/>
    <path d="M0 252 C80 230 200 238 320 226 L320 340 L0 340Z" fill="${C.hill1}"/>
    <path d="M0 290 C90 274 210 280 320 272 L320 340 L0 340Z" fill="${C.hill2}"/>
    <path d="M40 270 q4 -10 8 0 M48 270 q3 -7 6 0 M286 254 q4 -10 8 0 M294 254 q3 -7 6 0" stroke="${C.hill3}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="236" cy="278" rx="44" ry="6" fill="${C.hill3}" opacity=".7"/>
    <g transform="translate(236 152) scale(.62)">${jesus({ pose: 'reach', look: -4, sad: true })}</g>
    <!-- sheep sitting with a phone -->
    <ellipse cx="96" cy="314" rx="52" ry="7" fill="${C.hill3}" opacity=".7"/>
    <g transform="translate(92 284) scale(.86)">
      <rect x="-30" y="22" width="12" height="20" rx="6" fill="${C.hoof}" ${O}/>
      <rect x="18" y="24" width="12" height="18" rx="6" fill="${C.hoof}" ${O}/>
      ${cloud(lambBody)}
      <g transform="translate(-6 -40)">${lambHead({ look: 3, lookY: 3, mouth: 'flat' })}</g>
      <!-- phone glow + phone -->
      <path d="M8 -26 L44 -6 L36 22 Z" fill="${C.glow}" opacity=".45"/>
      <rect x="30" y="-12" width="22" height="36" rx="5" fill="${C.phone}" ${O} transform="rotate(16 41 6)"/>
      <g transform="rotate(16 41 6)"><rect x="34" y="-8" width="10" height="10" rx="3" fill="#25202E" stroke="#5B5470" stroke-width="1.4"/>
        <circle cx="37" cy="-5" r="1.9" fill="#7C7494"/><circle cx="41" cy="-1" r="1.9" fill="#7C7494"/><circle cx="41" cy="-5" r="1" fill="#7C7494"/></g>
      <ellipse cx="30" cy="12" rx="7" ry="6" fill="${C.hoof}" ${O}/>
      <ellipse cx="54" cy="18" rx="6.5" ry="5.5" fill="${C.hoof}" ${O}/>
    </g>
    <!-- more notification bubbles -->
    ${[[86, 202, .8, `<g transform="translate(0 -2)"><rect x="-7" y="-7" width="14" height="14" rx="4" fill="${C.orange}"/><circle cx="0" cy="0" r="3.4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="4" cy="-4" r="1" fill="#fff"/></g>`],
]
      .map(([x, y, k, icon]) => `<g transform="translate(${x} ${y}) scale(${k})">
        <rect x="-14" y="-14" width="28" height="24" rx="8" fill="#fff" ${O}/><path d="M-4 10 L-8 18 L4 10Z" fill="#fff" ${O}/>
        <path d="M-5 8.5 L4 8.5" stroke="#fff" stroke-width="3"/>
        ${icon}<circle cx="13" cy="-13" r="6" fill="#F0566B" ${O}/></g>`).join('')}
    <!-- social bubbles -->
    <g transform="translate(132 224) scale(.85)">
      <rect x="-14" y="-14" width="28" height="24" rx="8" fill="#fff" ${O}/><path d="M-4 10 L-8 18 L4 10Z" fill="#fff" ${O}/>
      <path d="M0 4 C-10 -4 -6 -11 0 -6 C6 -11 10 -4 0 4Z" fill="#F0566B"/>
      <circle cx="13" cy="-13" r="6" fill="#F0566B" ${O}/>
    </g>
    <g transform="translate(46 238) scale(.75)">
      <rect x="-14" y="-14" width="28" height="24" rx="8" fill="#fff" ${O}/>
      <path d="M-6 -6 L-6 4 L6 -1Z" fill="${C.orange}"/>
      <circle cx="13" cy="-13" r="6" fill="#F0566B" ${O}/>
    </g>
  `, [0.84, 1]);

  /* ---------- 2. Jesus hugging a happy lamb ---------- */
  const hold = svg('0 0 320 380', 290, () => `
    <circle cx="160" cy="200" r="150" fill="${C.halo}"/>
    <circle cx="160" cy="118" r="80" fill="${C.sunA}"/>
    <circle cx="160" cy="118" r="80" fill="none" stroke="${C.sun}" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round"/>
    <ellipse cx="160" cy="326" rx="80" ry="8" fill="${C.hill2}" opacity=".7"/>
    <g transform="translate(160 124)">${jesus({ pose: 'hug', lamb: `
      <g transform="translate(2 136) scale(.9)">
        <rect x="-8" y="30" width="11" height="18" rx="5.5" fill="${C.hoof}" ${O}/>
        <rect x="10" y="30" width="11" height="16" rx="5.5" fill="${C.hoof}" ${O}/>
        ${cloud(lambBody)}
        <g transform="translate(-40 -22)">${lambHead({ happy: true })}</g>
      </g>` })}</g>
    <path d="M60 70 l0 10 M55 75 l10 0 M262 60 l0 8 M258 64 l8 0 M266 170 l0 8 M262 174 l8 0" stroke="${C.sunB}" stroke-width="3" stroke-linecap="round"/>
  `);

  /* ---------- dove with olive branch ---------- */
  const dove = svg('0 0 240 200', 210, () => `
    <circle cx="120" cy="104" r="90" fill="${C.halo}"/>
    <path d="M118 100 C110 70 120 42 152 22 C150 40 158 52 172 58 C162 66 156 80 146 98Z" fill="${C.woolS}" ${JO}/>
    <path d="M70 124 C52 116 40 108 28 110 C34 120 34 130 30 140 C44 142 56 138 72 134Z" fill="${C.woolS}" ${JO}/>
    <path d="M66 126 C70 100 110 86 146 92 C162 74 196 76 200 100 C204 120 186 128 172 128 C156 146 116 150 90 142 C78 138 68 134 66 126Z" fill="${C.wool}" ${JO}/>
    <path d="M200 100 L216 104 L200 110Z" fill="${C.orange}" ${JO}/>
    <ellipse cx="184" cy="98" rx="4.2" ry="5.4" fill="${J.out}"/><circle cx="185.6" cy="96" r="1.6" fill="#fff"/>
    <circle cx="176" cy="110" r="5" fill="${C.blush}" opacity=".55"/>
    <path d="M128 112 C112 84 86 62 50 52 C58 60 62 68 62 76 C52 76 46 80 42 88 C54 90 60 94 64 100 C58 102 54 106 52 112 C80 118 108 120 128 116Z" fill="${C.wool}" ${JO}/>
    <path d="M64 78 C84 84 104 96 118 108 M66 100 C88 102 106 108 120 114" stroke="${C.woolS}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M214 108 C220 116 224 126 226 138" stroke="#5E7A3A" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="226" cy="118" rx="8" ry="4" fill="#8FB25A" ${JO} transform="rotate(40 226 118)"/>
    <ellipse cx="216" cy="130" rx="8" ry="4" fill="#A3C46C" ${JO} transform="rotate(-20 216 130)"/>
    <ellipse cx="230" cy="136" rx="7" ry="3.6" fill="#8FB25A" ${JO} transform="rotate(70 230 136)"/>
  `);

  /* ---------- open Bible ---------- */
  const book = svg('0 0 260 180', 210, () => `
    <circle cx="130" cy="98" r="82" fill="${C.halo}"/>
    <path d="M130 30 L130 8 M98 38 L88 18 M162 38 L172 18 M72 56 L54 42 M188 56 L206 42" stroke="${C.sunB}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="130" cy="164" rx="100" ry="8" fill="${C.hill2}" opacity=".7"/>
    <path d="M14 62 C58 48 100 52 130 66 C160 52 202 48 246 62 L246 152 C202 140 160 144 130 160 C100 144 58 140 14 152Z" fill="${C.terraD}" ${JO}/>
    <path d="M22 54 C62 42 100 46 128 60 L128 148 C100 134 62 132 22 142Z" fill="#FFF8EC" ${JO}/>
    <path d="M238 54 C198 42 160 46 132 60 L132 148 C160 134 198 132 238 142Z" fill="#FFF8EC" ${JO}/>
    <path d="M22 142 C62 132 100 134 128 148 M238 142 C198 132 160 134 132 148" stroke="${C.woolS}" stroke-width="5" fill="none"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M40 ${72 + i * 13} C66 ${66 + i * 13} 92 ${68 + i * 13} ${i === 4 ? 84 : 112} ${76 + i * 13}" stroke="#EBD9BE" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${i < 1 ? 172 : 148} ${76 + i * 13} C170 ${68 + i * 13} 196 ${66 + i * 13} 220 ${72 + i * 13}" stroke="#EBD9BE" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M156 70 l0 -14 M150 62 l12 0" stroke="${C.orange}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M150 150 L150 176 L157 170 L164 176 L164 146Z" fill="${C.orange}" ${JO}/>
  `);

  /* ---------- coffee cup with a steam heart (no-trial paywall) ---------- */
  const coffee = svg('0 0 200 150', 150, () => `
    <circle cx="100" cy="80" r="70" fill="${C.halo}"/>
    <path d="M84 44 q-9 -9 0 -18 q9 -9 0 -18 M116 44 q-9 -9 0 -18 q9 -9 0 -18" stroke="${C.sun}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M100 30 C88 20 92 8 100 14 C108 8 112 20 100 30Z" fill="${C.orange}" ${JO} stroke-width="2.4"/>
    <ellipse cx="100" cy="130" rx="60" ry="10" fill="#fff" ${JO}/>
    <path d="M140 74 C168 68 172 102 136 106" stroke="${J.out}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M140 74 C168 68 172 102 136 106" stroke="#FFF3E6" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M52 60 L148 60 C148 100 130 126 100 126 C70 126 52 100 52 60Z" fill="#FFF3E6" ${JO}/>
    <path d="M55 80 L145 80 C144 86 143 90 141 94 L59 94 C57 90 56 86 55 80Z" fill="${C.orange}"/>
    <ellipse cx="100" cy="60" rx="48" ry="9" fill="#7A4A33" ${JO}/>
    <ellipse cx="90" cy="58" rx="14" ry="3" fill="#9A6448"/>
    <path d="M100 100 l0 16 M93 106 l14 0" stroke="${C.orange}" stroke-width="3.5" stroke-linecap="round"/>
  `);

  /* ---------- sunrise landscape (journey card background) ---------- */
  const landscape = `<svg viewBox="0 0 300 330" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4E3A5C"/><stop offset=".45" stop-color="#A9566A"/><stop offset=".72" stop-color="#E8703F"/><stop offset="1" stop-color="#F9C99A"/></linearGradient>
        <radialGradient id="lsun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE7C9"/><stop offset=".55" stop-color="#FBD9B5" stop-opacity=".9"/><stop offset="1" stop-color="#F9C99A" stop-opacity="0"/></radialGradient></defs>
      <rect width="300" height="330" fill="url(#lsky)"/>
      <circle cx="150" cy="226" r="110" fill="url(#lsun)" opacity=".7"/>
      <circle cx="150" cy="226" r="40" fill="#FFE2C2"/>
      <path d="M0 214 C50 196 100 200 150 212 C200 224 250 204 300 196 L300 330 L0 330Z" fill="#D9774A"/>
      <path d="M0 246 C60 226 130 232 190 244 C240 254 270 242 300 236 L300 330 L0 330Z" fill="#A9563A"/>
      <path d="M0 282 C80 264 160 270 230 280 C260 284 282 280 300 276 L300 330 L0 330Z" fill="#6E3424"/>
      <rect width="300" height="330" fill="#1C120B" opacity=".2"/>
    </svg>`;

  /* locked app icons, generic marks */
  const lockGlyph = `<svg viewBox="0 0 24 24" width="22" height="22"><rect x="5" y="10" width="14" height="10" rx="2.5" fill="#FBD9B5" stroke="#2A1A10" stroke-width="1.6"/><path d="M8 10 V7.5 a4 4 0 0 1 8 0 V10" fill="none" stroke="#FBD9B5" stroke-width="2.4"/><path d="M8 10 V7.5 a4 4 0 0 1 8 0 V10" fill="none" stroke="#2A1A10" stroke-width=".8"/></svg>`;
  const appIcon = (bg, glyph) => `<div class="appicon" style="background:${bg}">${glyph}<span class="lk">${lockGlyph}</span></div>`;
  const apps = `<div class="apps">
    ${appIcon('linear-gradient(45deg,#F9CE34,#EE2A7B 50%,#6228D7)', '<svg viewBox="0 0 24 24" width="34"><rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="#fff" stroke-width="2"/><circle cx="16.6" cy="7.4" r="1.1" fill="#fff"/></svg>')}
    ${appIcon('#111', '<svg viewBox="0 0 24 24" width="32"><path d="M13 4 v11 a3 3 0 1 1 -3 -3" fill="none" stroke="#25F4EE" stroke-width="2.4" transform="translate(-1 1)"/><path d="M13 4 v11 a3 3 0 1 1 -3 -3" fill="none" stroke="#FE2C55" stroke-width="2.4" transform="translate(1 -1)"/><path d="M13 4 v11 a3 3 0 1 1 -3 -3 M13 4 q1 4 5 4" fill="none" stroke="#fff" stroke-width="2.4"/></svg>')}
    ${appIcon('#FF0033', '<svg viewBox="0 0 24 24" width="34"><rect x="3" y="6" width="18" height="12" rx="4" fill="#fff"/><path d="M10 9 l5 3 l-5 3z" fill="#FF0033"/></svg>')}
    ${appIcon('#000', '<svg viewBox="0 0 24 24" width="28"><path d="M5 5 L19 19 M19 5 L5 19" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>')}
  </div>`;

  const laurel = (flip) => `<svg viewBox="0 0 40 80" width="30" height="62" style="${flip ? 'transform:scaleX(-1)' : ''}">
    <path d="M30 76 q-24 -20 -18 -66" stroke="var(--primary)" stroke-width="2.4" fill="none"/>
    ${[0, 1, 2, 3, 4, 5].map(i => { const y = 66 - i * 11, x = 17 + (i < 3 ? -i * 1.4 : -4 + (i - 3) * 1.2); return `<ellipse cx="${x - 6}" cy="${y}" rx="7" ry="3.2" fill="var(--primary)" transform="rotate(${-30 - i * 6} ${x - 6} ${y})"/><ellipse cx="${x + 6}" cy="${y - 4}" rx="7" ry="3.2" fill="var(--primary-light)" transform="rotate(${40 + i * 4} ${x + 6} ${y - 4})"/>`; }).join('')}
  </svg>`;

  return { walk, hold, dove, book, coffee, landscape, apps, laurel };
})();

