// Built-in SVG data URIs preserved verbatim from source presentation

    export const DEFAULT_DEMO_SCREENSHOT_URI: string = (() => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 760" width="1120" height="760">
        <defs>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#AAD3DF"/>
            <stop offset="100%" stop-color="#96C5D4"/>
          </linearGradient>
          <filter id="cardShadow" x="-8%" y="-8%" width="116%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#0F172A" flood-opacity="0.14"/>
          </filter>
        </defs>

        <!-- Browser Top Chrome -->
        <rect width="1120" height="760" fill="#E9EEF2"/>
        <rect x="0" y="0" width="1120" height="34" fill="#DFE6EC"/>
        <path d="M12 34 L12 10 Q12 5 17 5 L235 5 Q240 5 240 10 L240 34 Z" fill="#FFFFFF"/>
        <circle cx="28" cy="19" r="6" fill="none" stroke="#475569" stroke-width="1.4"/>
        <text x="41" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="600" fill="#1E293B">RE Compass (Philippines) — Spatial...</text>
        <text x="224" y="23" font-family="sans-serif" font-size="13" fill="#64748B">×</text>
        <text x="256" y="24" font-family="sans-serif" font-size="16" fill="#475569">+</text>

        <!-- URL Address Bar -->
        <rect x="0" y="34" width="1120" height="38" fill="#FFFFFF"/>
        <line x1="0" y1="72" x2="1120" y2="72" stroke="#CBD5E1" stroke-width="1"/>
        <text x="16" y="57" font-family="sans-serif" font-size="14" fill="#64748B">←   →   ↻</text>
        <rect x="86" y="40" width="760" height="26" rx="13" fill="#F1F5F9"/>
        <text x="104" y="57" font-family="system-ui, sans-serif" font-size="12.5" fill="#1E293B">🔒  https://re-compass.vercel.app</text>

        <!-- App Top Bar -->
        <rect x="0" y="72" width="1120" height="52" fill="#FFFFFF"/>
        <line x1="0" y1="124" x2="1120" y2="124" stroke="#E2E8F0" stroke-width="1"/>
        <rect x="18" y="83" width="30" height="30" rx="8" fill="#0D6E6E"/>
        <circle cx="33" cy="98" r="8" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
        <polygon points="33,92 36,98 33,104 30,98" fill="#FFFFFF"/>
        <text x="56" y="96" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#0F172A">RE COMPASS</text>
        <text x="56" y="110" font-family="monospace" font-size="9.5" font-weight="600" fill="#64748B">PHILIPPINES · REI PH</text>

        <!-- Horizon / Notebook Switcher -->
        <rect x="192" y="84" width="88" height="28" rx="7" fill="#0D6E6E"/>
        <text x="210" y="102" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">🗺 Horizon</text>
        <rect x="286" y="84" width="92" height="28" rx="7" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="299" y="102" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#475569">📓 Notebook</text>

        <!-- Right Controls: Lens, Language, Tier 1: Public -->
        <rect x="546" y="84" width="144" height="28" rx="7" fill="#FFFFFF" stroke="#CBD5E1"/>
        <text x="558" y="102" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#1E293B">Lens: General        ⌄</text>
        <rect x="720" y="84" width="132" height="28" rx="7" fill="#FFFFFF" stroke="#CBD5E1"/>
        <text x="734" y="102" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#1E293B">English              ⌄</text>
        <rect x="886" y="84" width="140" height="28" rx="7" fill="#F0FDFA" stroke="#5EEAD4"/>
        <text x="900" y="102" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F766E">🛡 Tier 1: Public   ⌄</text>
        <circle cx="1048" cy="98" r="13" fill="#F8FAFC" stroke="#CBD5E1"/>
        <text x="1043" y="102" font-family="sans-serif" font-size="11" fill="#475569">☾</text>
        <rect x="1070" y="85" width="26" height="26" rx="6" fill="#F8FAFC" stroke="#CBD5E1"/>
        <text x="1078" y="102" font-family="sans-serif" font-size="11" fill="#475569">↪</text>

        <!-- Map Canvas (Philippines Basemap + EEZ + Landforms) -->
        <rect x="0" y="124" width="1120" height="636" fill="url(#seaGrad)"/>
        <path d="M560,150 Q660,170 695,300 Q735,440 770,560 Q745,675 610,695 Q475,685 450,565 Q460,420 510,280 Z" fill="none" stroke="#7EAEC4" stroke-width="2.5" opacity="0.75"/>
        <circle cx="445" cy="485" r="24" fill="none" stroke="#8C9EB5" stroke-width="2"/>
        <circle cx="430" cy="520" r="16" fill="none" stroke="#8C9EB5" stroke-width="2"/>
        <circle cx="965" cy="575" r="28" fill="none" stroke="#8C9EB5" stroke-width="2"/>

        <!-- Philippine Archipelago Stylized Vector Landmasses -->
        <path d="M598,175 L632,178 L646,238 L636,298 L616,328 L645,352 L678,378 L666,392 L630,368 L604,352 L588,318 L585,260 Z" fill="#E8ECE3" stroke="#9EB09A" stroke-width="1.5"/>
        <path d="M610,192 L626,195 L634,252 L614,274 L602,235 Z" fill="#C9DFB8" opacity="0.8"/>
        <path d="M578,365 L598,376 L594,408 L574,398 Z" fill="#E8ECE3" stroke="#9EB09A" stroke-width="1.4"/>
        <path d="M518,432 L542,422 L488,522 L472,512 Z" fill="#E8ECE3" stroke="#9EB09A" stroke-width="1.4"/>
        <path d="M614,426 L638,424 L636,456 L612,452 Z" fill="#E8ECE3" stroke="#9EB09A" stroke-width="1.4"/>
        <path d="M644,442 L660,444 L656,488 L640,484 Z" fill="#E8ECE3" stroke="#9EB09A" stroke-width="1.4"/>
        <path d="M668,446 L680,448 L674,486 L664,484 Z" fill="#E8ECE3" stroke="#9EB09A" stroke-width="1.4"/>
        <path d="M692,402 L724,406 L726,442 L696,438 Z" fill="#E8ECE3" stroke="#9EB09A" stroke-width="1.4"/>
        <path d="M686,444 L702,446 L702,482 L686,480 Z" fill="#E8ECE3" stroke="#9EB09A" stroke-width="1.4"/>
        <path d="M674,524 L742,516 L758,568 L734,624 L678,618 L640,596 L624,612 L614,592 L654,562 Z" fill="#E8ECE3" stroke="#9EB09A" stroke-width="1.5"/>
        <path d="M694,534 L736,536 L734,592 L690,588 Z" fill="#C9DFB8" opacity="0.75"/>
        <path d="M360,620 L465,610 L488,655 L440,755 L360,755 Z" fill="#E8ECE3" stroke="#9EB09A" stroke-width="1.4"/>

        <!-- Map Labels -->
        <text x="582" y="254" font-family="system-ui, sans-serif" font-size="12" font-style="italic" fill="#64748B">Luzon</text>
        <text x="588" y="274" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#334155">Manila</text>
        <text x="604" y="346" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#7E5E7A">Philippines</text>
        <text x="676" y="466" font-family="system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#334155">Cebu City</text>
        <text x="462" y="492" font-family="system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#334155">Puerto Princesa</text>
        <text x="610" y="556" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">Zamboanga</text>
        <text x="708" y="562" font-family="system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#334155">Davao City</text>
        <text x="902" y="576" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#7E5E7A">Belau</text>

        <!-- Floating Top-Center Map Action Pill -->
        <g filter="url(#cardShadow)">
          <rect x="318" y="138" width="484" height="38" rx="19" fill="#FFFFFF"/>
          <text x="340" y="162" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E293B">🛰 Satellite</text>
          <text x="436" y="162" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E293B">⬠ Draw Site Polygon</text>
          <text x="590" y="162" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E293B">📍 Drop Pin</text>
          <text x="690" y="162" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E293B">🎫 Track Report</text>
        </g>

        <!-- Floating Left Drawer: HORIZON LAYERS -->
        <g filter="url(#cardShadow)">
          <rect x="16" y="138" width="334" height="606" rx="14" fill="#FFFFFF"/>
          <text x="34" y="166" font-family="system-ui, sans-serif" font-size="12.5" font-weight="800" fill="#0F172A">📚 HORIZON LAYERS</text>
          <text x="298" y="166" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#64748B">Hide</text>
          <line x1="16" y1="180" x2="350" y2="180" stroke="#E2E8F0" stroke-width="1"/>

          <!-- Pilot Corridors -->
          <text x="34" y="202" font-family="monospace" font-size="10.5" font-weight="700" fill="#475569">📍 PILOT CORRIDORS</text>
          <rect x="32" y="212" width="142" height="44" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="42" y="231" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Laguna de Bay</text>
          <text x="42" y="245" font-family="system-ui, sans-serif" font-size="10" fill="#64748B">Floating Solar PV</text>

          <rect x="182" y="212" width="146" height="44" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="192" y="231" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Guimaras Strait &amp; I...</text>
          <text x="192" y="245" font-family="system-ui, sans-serif" font-size="10" fill="#64748B">Offshore Wind &amp; Coast...</text>

          <rect x="32" y="264" width="142" height="44" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="42" y="283" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">San Miguel Bay</text>
          <text x="42" y="297" font-family="system-ui, sans-serif" font-size="10" fill="#64748B">Offshore Wind</text>

          <rect x="182" y="264" width="146" height="44" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="192" y="283" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Siargao Island</text>
          <text x="192" y="297" font-family="system-ui, sans-serif" font-size="10" fill="#64748B">Hybrid Solar &amp; Microgrid</text>

          <line x1="32" y1="324" x2="328" y2="324" stroke="#E2E8F0" stroke-width="1"/>

          <!-- Geographic Filter (Multi) -->
          <text x="34" y="346" font-family="monospace" font-size="10.5" font-weight="700" fill="#0F766E">🎛 GEOGRAPHIC FILTER (MULTI)</text>
          <text x="34" y="368" font-family="monospace" font-size="10" font-weight="700" fill="#64748B">1. ISLAND GROUPS</text>
          <rect x="34" y="376" width="56" height="24" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="46" y="392" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#334155">Luzon</text>
          <rect x="96" y="376" width="64" height="24" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="108" y="392" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#334155">Visayas</text>
          <rect x="166" y="376" width="76" height="24" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="178" y="392" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#334155">Mindanao</text>

          <text x="34" y="422" font-family="monospace" font-size="10" font-weight="700" fill="#64748B">2. REGIONS (ALL)</text>
          <rect x="34" y="430" width="292" height="92" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
          <rect x="42" y="438" width="54" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="49" y="452" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">BARMM</text>
          <rect x="102" y="438" width="42" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="111" y="452" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">CAR</text>
          <rect x="150" y="438" width="42" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="159" y="452" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">NCR</text>
          <rect x="198" y="438" width="40" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="208" y="452" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">NIR</text>
          <rect x="244" y="438" width="60" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="252" y="452" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">Region I</text>

          <rect x="42" y="465" width="62" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="49" y="479" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">Region II</text>
          <rect x="110" y="465" width="66" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="117" y="479" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">Region III</text>
          <rect x="182" y="465" width="76" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="189" y="479" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">Region IV-A</text>

          <rect x="42" y="492" width="76" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="49" y="506" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">Region IV-B</text>
          <rect x="124" y="492" width="66" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="131" y="506" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">Region IX</text>
          <rect x="196" y="492" width="64" height="21" rx="5" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="204" y="506" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#334155">Region V</text>

          <text x="34" y="542" font-family="monospace" font-size="10" font-weight="700" fill="#64748B">3. PROVINCES (ALL)</text>
          <rect x="34" y="550" width="292" height="26" rx="6" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="44" y="567" font-family="system-ui, sans-serif" font-size="11" fill="#94A3B8">Search 121 provinces...</text>

          <rect x="34" y="582" width="292" height="86" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
          <rect x="46" y="592" width="12" height="12" rx="3" fill="none" stroke="#94A3B8"/>
          <text x="66" y="602" font-family="system-ui, sans-serif" font-size="11" fill="#334155">Abra</text>
          <rect x="46" y="614" width="12" height="12" rx="3" fill="none" stroke="#94A3B8"/>
          <text x="66" y="624" font-family="system-ui, sans-serif" font-size="11" fill="#334155">Agusan del Norte</text>
          <rect x="46" y="636" width="12" height="12" rx="3" fill="none" stroke="#94A3B8"/>
          <text x="66" y="646" font-family="system-ui, sans-serif" font-size="11" fill="#334155">Agusan del Sur</text>

          <!-- Drawer Footer Stats -->
          <text x="34" y="694" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F172A">Matching Plants &amp; RE:</text>
          <text x="196" y="694" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#0F766E">1,707 (183,393.8 MW)</text>
          <text x="34" y="720" font-family="system-ui, sans-serif" font-size="10.5" fill="#64748B">465 plants · 1,242 DOE RE</text>
          <rect x="218" y="704" width="108" height="24" rx="6" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="230" y="720" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#1E293B">👁 Show on map</text>
        </g>

        <!-- Bottom-Center Ask Horizon Prompt Chips & Input Bar -->
        <g filter="url(#cardShadow)">
          <rect x="372" y="640" width="214" height="24" rx="12" fill="#FFFFFF"/>
          <text x="384" y="656" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">Show operational coal plants in Bataan</text>
          <rect x="594" y="640" width="184" height="24" rx="12" fill="#FFFFFF"/>
          <text x="606" y="656" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">How many solar plants in Visayas?</text>

          <rect x="398" y="670" width="186" height="24" rx="12" fill="#FFFFFF"/>
          <text x="410" y="686" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">Off-grid SPUG plants in Palawan</text>
          <rect x="592" y="670" width="136" height="24" rx="12" fill="#FFFFFF"/>
          <text x="606" y="686" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">Wind plants in Luzon</text>

          <rect x="358" y="702" width="484" height="42" rx="21" fill="#FFFFFF"/>
          <text x="378" y="728" font-family="system-ui, sans-serif" font-size="12.5" fill="#64748B">✨  Ask Horizon (e.g. "Show operational coal plants in Bataan")...</text>
          <circle cx="818" cy="723" r="14" fill="#99D5D2"/>
          <text x="812" y="727" font-family="sans-serif" font-size="12" fill="#FFFFFF">➤</text>
        </g>

        <!-- Bottom-Right Zoom Controls -->
        <g filter="url(#cardShadow)">
          <rect x="1074" y="638" width="30" height="74" rx="8" fill="#FFFFFF"/>
          <text x="1084" y="658" font-family="sans-serif" font-size="16" font-weight="700" fill="#334155">+</text>
          <line x1="1074" y1="664" x2="1104" y2="664" stroke="#E2E8F0"/>
          <text x="1085" y="682" font-family="sans-serif" font-size="16" font-weight="700" fill="#334155">−</text>
          <line x1="1074" y1="688" x2="1104" y2="688" stroke="#E2E8F0"/>
          <text x="1084" y="705" font-family="sans-serif" font-size="11" font-weight="700" fill="#334155">⬍</text>
        </g>
      </svg>`;
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    })();

    export const DEFAULT_DEMO_QR_URI: string = (() => {
      const m = [
        '11111110110010101010101111111',
        '10000010011011110100001000001',
        '10111010011000110001001011101',
        '10111010000001111100001011101',
        '10111010110010101101101011101',
        '10000010001010100001101000001',
        '11111110101010101010101111111',
        '00000000011110100001000000000',
        '11101011110010101111101000101',
        '00011000110101101001001110101',
        '01111111011011001010011111101',
        '01011001010000011111100110110',
        '11110111111010000000110101110',
        '01111101011110101001000011011',
        '00110010100100011010001111100',
        '11111101110101011111111110011',
        '01111110010000100100010111100',
        '10110100001011111000000001111',
        '10011111111100110101101110111',
        '00101101011111010100111100010',
        '11001111111001011111111111010',
        '00000000110111100100100010100',
        '11111110111100011010101011111',
        '10000010010010111100100010110',
        '10111010111101110111111110010',
        '10111010001110111111100000001',
        '10111010110010000110110111110',
        '10000010011111010001001010001',
        '11111110110011111100111101111'
      ];
      let rects = '';
      for (let r = 0; r < m.length; r++) {
        for (let c = 0; c < m[r].length; c++) {
          if (m[r][c] === '1') {
            rects += `<rect x="${c + 2}" y="${r + 2}" width="1" height="1"/>`;
          }
        }
      }
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 33 33" shape-rendering="crispEdges"><rect width="33" height="33" fill="#FFFFFF"/><g fill="#000000">${rects}</g></svg>`;
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    })();

    // ==================== SLIDE 2 & 3 MEDIA UPLOAD SHOWCASES ====================
    function setupImageDropzone({ zoneId, imgId, inputId, storageKey, replaceBtnId, defaultDataUrl, resetBtnId }) {
      const zone = document.getElementById(zoneId);
      const img = document.getElementById(imgId);
      const input = document.getElementById(inputId);
      const replaceBtn = document.getElementById(replaceBtnId);
      const resetBtn = resetBtnId ? document.getElementById(resetBtnId) : null;
      if (!zone || !img || !input) return;

      function applyMedia(dataUrl, isCustom) {
        img.src = dataUrl;
        zone.classList.add('has-image');
        if (resetBtn) {
          resetBtn.style.display = (isCustom && defaultDataUrl) ? 'inline-block' : 'none';
        }
      }

      function handleFile(file) {
        if (!file || !file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = ev => {
          const dataUrl = ev.target.result;
          applyMedia(dataUrl, true);
          safeSetStorage(storageKey, dataUrl);
        };
        reader.readAsDataURL(file);
      }

      const saved = safeGetStorage(storageKey);
      if (saved) {
        applyMedia(saved, true);
      } else if (defaultDataUrl) {
        applyMedia(defaultDataUrl, false);
      }

      zone.addEventListener('click', e => {
        if (e.target.closest('.overlay-chip-btn')) return;
        input.click();
      });

      if (replaceBtn) {
        replaceBtn.addEventListener('click', e => {
          e.stopPropagation();
          input.click();
        });
      }

      if (resetBtn && defaultDataUrl) {
        resetBtn.addEventListener('click', e => {
          e.stopPropagation();
          try { localStorage.removeItem(storageKey); } catch (err) {}
          applyMedia(defaultDataUrl, false);
        });
      }

      input.addEventListener('change', e => {
        const file = e.target.files && e.target.files[0];
        handleFile(file);
        input.value = '';
      });

      zone.addEventListener('dragover', e => {
        e.preventDefault();
        zone.classList.add('drag-over');
      });

      zone.addEventListener('dragleave', () => {
        zone.classList.remove('drag-over');
      });

      zone.addEventListener('drop', e => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        handleFile(file);
      });
    }

    setupImageDropzone({
      zoneId: 'demoScreenshotZone',
      imgId: 'demoScreenshotImg',
      inputId: 'demoScreenshotInput',
      storageKey: DEMO_SCREENSHOT_KEY,
      replaceBtnId: 'btnReplaceScreenshot',
      defaultDataUrl: DEFAULT_DEMO_SCREENSHOT_URI,
      resetBtnId: 'btnResetScreenshot'
    });

    setupImageDropzone({
      zoneId: 'demoQrZone',
      imgId: 'demoQrImg',
      inputId: 'demoQrInput',
      storageKey: DEMO_QR_KEY,
      replaceBtnId: 'btnReplaceQr',
      defaultDataUrl: DEFAULT_DEMO_QR_URI,
      resetBtnId: 'btnResetQr'
    });

    // Slide 3 Permanent 3-Photo Bento Collage (with optional replace/reset)
    function setupCollageSlot({ slotId, imgId, inputId, storageKey, replaceBtnId, resetBtnId, defaultSrc }) {
      const slot = document.getElementById(slotId);
      const img = document.getElementById(imgId);
      const input = document.getElementById(inputId);
      const replaceBtn = document.getElementById(replaceBtnId);
      const resetBtn = document.getElementById(resetBtnId);
      if (!slot || !img || !input) return;

      function applyPhoto(src, isCustom) {
        img.src = src;
        if (resetBtn) {
          resetBtn.style.display = isCustom ? 'inline-block' : 'none';
        }
      }

      function handleFile(file) {
        if (!file || !file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = ev => {
          const dataUrl = ev.target.result;
          applyPhoto(dataUrl, true);
          safeSetStorage(storageKey, dataUrl);
        };
        reader.readAsDataURL(file);
      }

      const saved = safeGetStorage(storageKey);
      if (saved) {
        applyPhoto(saved, true);
      } else {
        applyPhoto(defaultSrc, false);
      }

      slot.addEventListener('click', e => {
        if (e.target.closest('.overlay-chip-btn')) return;
        input.click();
      });

      replaceBtn?.addEventListener('click', e => {
        e.stopPropagation();
        input.click();
      });

      resetBtn?.addEventListener('click', e => {
        e.stopPropagation();
        try { localStorage.removeItem(storageKey); } catch (err) {}
        applyPhoto(defaultSrc, false);
      });

      input.addEventListener('change', e => {
        const file = e.target.files && e.target.files[0];
        handleFile(file);
        input.value = '';
      });

      slot.addEventListener('dragover', e => {
        e.preventDefault();
        slot.style.outline = '2.5px solid var(--blue)';
      });

      slot.addEventListener('dragleave', () => {
        slot.style.outline = 'none';
      });

      slot.addEventListener('drop', e => {
        e.preventDefault();
        slot.style.outline = 'none';
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        handleFile(file);
      });
    }

    setupCollageSlot({
      slotId: 'collageSlot1',
      imgId: 'collageImg1',
      inputId: 'collagePhoto1Input',
      storageKey: COLLAGE_1_KEY,
      replaceBtnId: 'btnReplaceCollage1',
      resetBtnId: 'btnResetCollage1',
      defaultSrc: 'PAA photo.jpeg'
    });

    setupCollageSlot({
      slotId: 'collageSlot2',
      imgId: 'collageImg2',
      inputId: 'collagePhoto2Input',
      storageKey: COLLAGE_2_KEY,
      replaceBtnId: 'btnReplaceCollage2',
      resetBtnId: 'btnResetCollage2',
      defaultSrc: 'WhatsApp Image 2026-04-15 at 2.39.41 PM.jpeg'
    });

    setupCollageSlot({
      slotId: 'collageSlot3',
      imgId: 'collageImg3',
      inputId: 'collagePhoto3Input',
      storageKey: COLLAGE_3_KEY,
      replaceBtnId: 'btnReplaceCollage3',
      resetBtnId: 'btnResetCollage3',
      defaultSrc: 'WhatsApp Image 2026-04-13 at 12.20.44 PM.jpeg'
    });

    // Slide 2 Demo Screenshot Fit Toggle (Contain / Cover)
    const btnToggleFit = document.getElementById('btnToggleFit');
    if (btnToggleFit) {
      btnToggleFit.addEventListener('click', e => {
        e.stopPropagation();
        demoFitMode = demoFitMode === 'contain' ? 'cover' : 'contain';
        const img = document.getElementById('demoScreenshotImg');
        if (img) img.style.objectFit = demoFitMode;
        btnToggleFit.textContent = demoFitMode === 'contain' ? 'Fit: Contain' : 'Fit: Cover';
      });
    }

    // Slide 2 Editable Demo URL + Copy / Open
    const demoUrlInput = document.getElementById('demoUrlInput');
    if (demoUrlInput) {
      const savedUrl = safeGetStorage(DEMO_URL_KEY);
      if (savedUrl && savedUrl !== 'https://re-compass-demo.rei-ph.org') {
        demoUrlInput.value = savedUrl;
      } else {
        demoUrlInput.value = 'https://re-compass.vercel.app/';
      }
      demoUrlInput.addEventListener('input', () => {
        safeSetStorage(DEMO_URL_KEY, demoUrlInput.value);
      });

      document.getElementById('btnCopyUrl')?.addEventListener('click', () => {
        const valueToCopy = (demoUrlInput.value || '').trim() || DEFAULT_DEMO_URL;
        demoUrlInput.value = valueToCopy;
        demoUrlInput.select();
        try { document.execCommand('copy'); } catch (e) {}
        const btn = document.getElementById('btnCopyUrl');
        btn.textContent = 'Copied!';
        setTimeout(() => btn.textContent = 'Copy URL', 1400);
      });

      document.getElementById('btnOpenUrl')?.addEventListener('click', () => {
        let url = (demoUrlInput.value || '').trim() || DEFAULT_DEMO_URL;
        if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    }

    // Slide 3 Editable Field Visit Caption
    const fieldCaptionInput = document.getElementById('fieldCaptionInput');
    if (fieldCaptionInput) {
      const savedCaption = safeGetStorage(FIELD_CAPTION_KEY);
      if (savedCaption) fieldCaptionInput.value = savedCaption;
      fieldCaptionInput.addEventListener('input', () => {
        safeSetStorage(FIELD_CAPTION_KEY, fieldCaptionInput.value);
      });
    }

    // ==================== MODAL CONTENT & GROUPS ====================
