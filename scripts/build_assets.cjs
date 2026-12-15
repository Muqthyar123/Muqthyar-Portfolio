const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function buildIdCard() {
  const photo = await sharp('public/assets/meera_muqthyar.png')
    .resize(370, 410, { fit: 'cover', position: 'top' })
    .toBuffer();

  const svgDesign = `
    <svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0a0a0f"/>
          <stop offset="50%" stop-color="#1E293B"/>
          <stop offset="100%" stop-color="#060609"/>
        </linearGradient>
        <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#f8fafc"/>
        </linearGradient>
        <linearGradient id="borderGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.6"/>
          <stop offset="50%" stop-color="#3898FF" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.6"/>
        </linearGradient>
        <linearGradient id="accentGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#3898FF" stop-opacity="0"/>
          <stop offset="50%" stop-color="#3898FF"/>
          <stop offset="100%" stop-color="#3898FF" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <style>
        .name-text { font-family: 'Inter', 'Segoe UI', Arial, sans-serif; font-size: 24px; font-weight: 800; fill: #1E293B; text-anchor: middle; letter-spacing: 0.4px; }
        .tag-text  { font-family: 'Inter', 'Segoe UI', Arial, sans-serif; font-size: 11px; font-weight: 600; fill: #334155; text-anchor: middle; letter-spacing: 1.2px; }
      </style>

      <rect width="1024" height="1024" fill="url(#bgGrad)" />

      <!-- LEFT CARD -->
      <rect x="25" y="10" width="462" height="740" rx="24" fill="url(#cardGrad)" />
      <rect x="25" y="10" width="462" height="740" rx="24" stroke="url(#borderGrad)" stroke-width="1.5" fill="none" />
      <rect x="165" y="22" width="182" height="3" rx="1.5" fill="#3898FF" opacity="0.65" />
      <rect x="71" y="80" width="378" height="440" rx="16" fill="#ffffff" />
      <rect x="71" y="80" width="378" height="440" rx="16" stroke="#CBD5E1" stroke-opacity="0.45" stroke-width="1.5" fill="none" />
      <rect x="120" y="528" width="278" height="2" rx="1" fill="url(#accentGrad)" />
      <rect x="71" y="542" width="378" height="62" rx="14" fill="#ffffff" opacity="0.95" />
      <rect x="71" y="542" width="378" height="62" rx="14" stroke="#CBD5E1" stroke-opacity="0.55" fill="none" />
      <text x="260" y="581" class="name-text">Shaik Meera Muqthyar</text>
      <rect x="71" y="622" width="378" height="40" rx="10" fill="#f8fafc" stroke="#CBD5E1" stroke-opacity="0.35" />
      <text x="260" y="647" class="tag-text">ID: SMM-2026 • PORTFOLIO</text>

      <!-- RIGHT CARD -->
      <rect x="537" y="10" width="462" height="740" rx="24" fill="url(#cardGrad)" />
      <rect x="537" y="10" width="462" height="740" rx="24" stroke="url(#borderGrad)" stroke-width="1.5" fill="none" />
      <rect x="677" y="22" width="182" height="3" rx="1.5" fill="#3898FF" opacity="0.65" />
      <rect x="583" y="80" width="378" height="440" rx="16" fill="#ffffff" />
      <rect x="583" y="80" width="378" height="440" rx="16" stroke="#CBD5E1" stroke-opacity="0.45" stroke-width="1.5" fill="none" />
      <rect x="632" y="528" width="278" height="2" rx="1" fill="url(#accentGrad)" />
      <rect x="583" y="542" width="378" height="62" rx="14" fill="#ffffff" opacity="0.95" />
      <rect x="583" y="542" width="378" height="62" rx="14" stroke="#CBD5E1" stroke-opacity="0.55" fill="none" />
      <text x="772" y="581" class="name-text">Shaik Meera Muqthyar</text>
      <rect x="583" y="622" width="378" height="40" rx="10" fill="#f8fafc" stroke="#CBD5E1" stroke-opacity="0.35" />
      <text x="772" y="647" class="tag-text">ID: SMM-2026 • PORTFOLIO</text>
    </svg>
  `;

  await sharp(Buffer.from(svgDesign))
    .composite([
      { input: photo, top: 84, left: 75 },
      { input: photo, top: 84, left: 587 }
    ])
    .png()
    .toFile('public/assets/card_muqthyar.png');
}

async function buildLanyardTexture() {
  const svg = `
    <svg width="1024" height="512" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="strapBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#090d14"/>
          <stop offset="50%" stop-color="#1E293B"/>
          <stop offset="100%" stop-color="#090d14"/>
        </linearGradient>
      </defs>
      <rect width="1024" height="512" fill="url(#strapBg)"/>
      <line x1="0" y1="40" x2="1024" y2="40" stroke="#3898FF" stroke-opacity="0.35" stroke-width="4"/>
      <line x1="0" y1="472" x2="1024" y2="472" stroke="#3898FF" stroke-opacity="0.35" stroke-width="4"/>
      <text x="512" y="295" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="145" font-weight="900" letter-spacing="14" fill="#CBD5E1">MUQTHYAR</text>
    </svg>
  `;
  await sharp(Buffer.from(svg)).png().toFile('public/assets/lanyard_muqthyar.png');
}

async function buildPreview(filename, badge, title, subtitle, chips, accent) {
  const chipSvg = chips.map((c, i) => {
    const x = 64 + i * 165;
    return `
      <rect x="${x}" y="425" width="150" height="34" rx="17" fill="#334155" fill-opacity="0.65" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.2"/>
      <text x="${x + 75}" y="447" text-anchor="middle" font-family="monospace" font-size="13" fill="#CBD5E1">${c}</text>
    `;
  }).join('');

  const svg = `
    <svg width="960" height="540" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0b1120"/>
          <stop offset="55%" stop-color="#1E293B"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <radialGradient id="glow" cx="80%" cy="20%" r="55%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="960" height="540" fill="url(#bg)"/>
      <rect width="960" height="540" fill="url(#glow)"/>
      <g opacity="0.12" stroke="#CBD5E1" stroke-width="1">
        ${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="540"/>`).join('')}
        ${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 80}" x2="960" y2="${i * 80}"/>`).join('')}
      </g>
      <rect x="44" y="44" width="872" height="452" rx="24" fill="#1E293B" fill-opacity="0.55" stroke="#CBD5E1" stroke-opacity="0.16" stroke-width="1.5"/>
      <circle cx="82" cy="82" r="6" fill="#FFA116"/>
      <circle cx="104" cy="82" r="6" fill="#3898FF"/>
      <circle cx="126" cy="82" r="6" fill="#CBD5E1" fill-opacity="0.5"/>
      <rect x="64" y="132" width="290" height="30" rx="15" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-opacity="0.45"/>
      <text x="209" y="152" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" letter-spacing="2" fill="${accent}">${badge}</text>
      <text x="64" y="232" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="38" font-weight="800" fill="#CBD5E1">${title}</text>
      <text x="64" y="286" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="22" font-weight="500" fill="#CCD6E2" fill-opacity="0.82">${subtitle}</text>
      <line x1="64" y1="340" x2="896" y2="340" stroke="#334155" stroke-width="1.5"/>
      <text x="64" y="388" font-family="monospace" font-size="13" letter-spacing="2.5" fill="#CCD6E2" fill-opacity="0.55">CORE ARCHITECTURE &amp; STACK</text>
      ${chipSvg}
    </svg>
  `;
  await sharp(Buffer.from(svg)).png().toFile(path.join('public/assets', filename));
}

async function main() {
  fs.mkdirSync('public/assets', { recursive: true });
  await buildIdCard();
  await buildLanyardTexture();
  await buildPreview('project_venation.png', 'IEEE ICEC2NT 2026 • RESEARCH', 'Venation-Aware Deep Learning', 'Multi-Modal Medicinal Plant Species Recognition', ['Python', 'TensorFlow', 'OpenCV', 'ResNet-50'], '#3898FF');
  await buildPreview('project_session.png', 'FULL-STACK WEB PLATFORM', 'Session Monitoring System', 'Academic Session &amp; Real-Time Activity Platform', ['React.js', 'FastAPI', 'Python', 'MongoDB'], '#3898FF');
  await buildPreview('project_marketflow.png', 'DATA ENGINEERING PIPELINE', 'MarketFlow – Crypto ETL', 'Real-Time Streaming, Spark &amp; Airflow Analytics', ['Airflow', 'Kafka', 'PostgreSQL', 'Docker'], '#FFA116');
  await buildPreview('project_meeting.png', 'AI VOICE &amp; WEB PLATFORM', 'AI Business Meeting Assistant', 'LangGraph Insights, Whisper STT &amp; Kanban Tasks', ['React 18', 'FastAPI', 'MongoDB', 'Whisper'], '#3898FF');
  await buildPreview('project_portfolio.png', '3D INTERACTIVE PORTFOLIO', 'Personal Portfolio Website', 'Three.js Lanyard, Workstation &amp; Theme Lamp', ['React 19', 'Three.js', 'Tailwind 4', 'Motion'], '#3898FF');
  await buildPreview('cert_ieee_preview.png', 'IEEE 2ND ICEC2NT 2026', 'Oral Presentation Certificate', 'Venation-Aware Multi-Modal Deep Learning Paper', ['IEEE 2026', 'Oral Paper', 'Deep Learning'], '#FFA116');
  await buildPreview('cert_infosys_preview.png', 'INTERNSHIP • FEB–APR 2026', 'Infosys Springboard Intern', 'Real-Time Cryptocurrency ETL Platform', ['Airflow', 'Spark', 'PostgreSQL', 'Docker'], '#3898FF');
  await buildPreview('cert_nec_preview.png', 'B.TECH CSE • 2023–2027', 'Narasaraopeta Engineering College', 'Bachelor of Technology — Computer Science', ['B.Tech CSE', 'NEC', '2023–2027'], '#3898FF');
  console.log('Generated all custom assets in public/assets/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
