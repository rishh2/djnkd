import {
  ARTIST_PROFILE,
  ALL_RELEASES,
  DRIVE_LINKS,
  PLAYED_ALONGSIDE,
  PRESS_CLIPPINGS,
  TECH_RIDER,
  VENUES_PERFORMED
} from '../data/epkData';

async function imageToDataUri(src) {
  try {
    const res = await fetch(src);
    if (!res.ok) return src;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : src);
      reader.onerror = () => resolve(src);
      reader.readAsDataURL(blob);
    });
  } catch {
    return src;
  }
}

export async function downloadEpkDossier() {
  // Embed all key photos & press clippings as base64 so downloaded EPK displays every image offline
  const [
    nkdLogo,
    heroPortrait,
    heroSmall,
    crimsonPhoto,
    liveConsole,
    bioBw,
    studioPhoto,
    ...clipImages
  ] = await Promise.all([
    imageToDataUri('/images/nkd-logo.png'),
    imageToDataUri('/images/nkd-hero-portrait.jpg'),
    imageToDataUri('/images/nkd-hero-small.jpg'),
    imageToDataUri('/images/nkd-red-trench.jpg'),
    imageToDataUri('/images/nkd-live-console.jpg'),
    imageToDataUri('/images/nkd-bio-bw.jpg'),
    imageToDataUri('/images/nkd-producer-studio.jpg'),
    ...PRESS_CLIPPINGS.map((c) => imageToDataUri(c.src))
  ]);

  const htmlContent = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>NKD — Naveen Kumar Dwivedi | Official Press Kit</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@700;800&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    background: #0f100e;
    color: #ffffff;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    line-height: 1.6;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .toolbar {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(15, 16, 14, 0.94);
    border-bottom: 1px solid rgba(255, 253, 1, 0.35);
    padding: 12px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #fffd01;
    color: #0f100e;
    border: none;
    padding: 10px 18px;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    border-radius: 4px;
    cursor: pointer;
    text-decoration: none;
  }
  .btn-outline {
    background: transparent;
    color: #ffffff;
    border: 1px solid rgba(255, 253, 1, 0.45);
  }
  .wrap { max-width: 1060px; margin: 0 auto; padding: 40px 28px 64px; }
  .section { padding: 38px 0; border-bottom: 1px solid rgba(255,255,255,0.12); page-break-inside: avoid; }
  .kicker { font-size: 11px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; color: #fffd01; margin-bottom: 8px; }
  h1, h2, h3 { font-family: 'Syne', sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: -0.02em; }
  h1 { font-size: 48px; line-height: 0.96; }
  h2 { font-size: 28px; margin-bottom: 18px; }
  .accent { color: #fffd01; }
  .pill {
    display: inline-block;
    border: 1.5px solid #ffffff;
    border-radius: 999px;
    padding: 7px 16px;
    font-size: 12px;
    font-weight: 600;
    margin: 14px 0;
  }
  .hero { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 32px; align-items: center; }
  .hero-photos { position: relative; display: grid; grid-template-columns: 1fr 0.72fr; gap: 14px; align-items: end; }
  .photo-card { border: 1px solid rgba(255, 253, 1, 0.45); overflow: hidden; background: #161814; border-radius: 4px; }
  .photo-card img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin: 22px 0; }
  .metric { padding: 18px; border-radius: 4px; background: #1c1f19; border: 1px solid rgba(255, 253, 1, 0.32); }
  .metric.lime { background: #fffd01; color: #0f100e; border: none; }
  .metric-val { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; line-height: 1; }
  .metric-lbl { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; margin-top: 6px; opacity: 0.85; }
  .bio-grid { display: grid; grid-template-columns: 0.85fr 1.15fr; gap: 24px; align-items: stretch; }
  .panel { background: #161814; border: 1px solid rgba(255,255,255,0.14); border-radius: 4px; padding: 20px; }
  .gallery-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
  .press-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .two-col { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
  .list-row { display: flex; justify-content: space-between; gap: 10px; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.1); font-size: 13px; }
  .muted { color: #b6bbb0; font-size: 14px; }
  .tag-wall { display: flex; flex-wrap: wrap; gap: 8px 12px; font-size: 13px; font-weight: 600; }
  .links-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
  .link-card { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; background: #161814; border: 1px solid rgba(255, 253, 1, 0.35); border-radius: 4px; text-decoration: none; color: #ffffff; font-size: 13px; font-weight: 600; }
  .link-card span { color: #fffd01; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; }
  @media (max-width: 780px) {
    .hero, .bio-grid, .metrics, .gallery-grid, .press-grid, .two-col { grid-template-columns: 1fr; }
    h1 { font-size: 36px; }
  }
  @media print {
    .toolbar { display: none !important; }
    .wrap { padding: 18px; }
    .section { page-break-inside: avoid; }
  }
</style>
</head>
<body>
  <div class="toolbar">
    <div style="font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#fffd01;font-weight:700;">
      NKD — Official Electronic Press Kit
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <button class="btn" onclick="window.print()">Save / Print as PDF</button>
      <a class="btn btn-outline" href="${ARTIST_PROFILE.whatsappUrl}" target="_blank">Book via WhatsApp</a>
    </div>
  </div>

  <div class="wrap">
    <!-- Hero -->
    <div class="section hero">
      <div>
        <div style="margin-bottom:14px;">
          <img src="${nkdLogo}" alt="NKD Logo" style="height:44px;width:auto;display:block;object-fit:contain;" />
        </div>
        <h1>NKD <span class="accent" style="display:block;font-size:30px;margin-top:4px;">OFFICIAL EPK</span></h1>
        <div class="pill">${ARTIST_PROFILE.fullName} · ${ARTIST_PROFILE.roleLine} · ${ARTIST_PROFILE.locationLine}</div>
        <p class="muted">${ARTIST_PROFILE.shortBio}</p>
        <div style="margin-top:16px;font-size:13px;">
          <strong class="accent">Bookings:</strong> ${ARTIST_PROFILE.bookingPhone} (WhatsApp) · ${ARTIST_PROFILE.bookingEmail}
        </div>
      </div>

      <div class="hero-photos">
        <div class="photo-card" style="aspect-ratio:3/4;">
          <img src="${heroPortrait}" alt="NKD Studio Portrait" style="object-position:center top;" />
        </div>
        <div class="photo-card" style="aspect-ratio:1/1;">
          <img src="${heroSmall}" alt="NKD Studio Session Portrait" style="object-position:center 18%;" />
        </div>
      </div>
    </div>

    <!-- Biography & Metrics -->
    <div class="section">
      <div class="kicker">01 — About &amp; Biography</div>
      <h2>15+ Years of <span class="accent">Dancefloor Craft</span></h2>
      <div class="metrics">
        ${ARTIST_PROFILE.metrics
          .map(
            (m, i) => `<div class="metric ${i === 0 || i === 2 ? 'lime' : ''}">
              <div class="metric-val">${m.value.toLocaleString()}${m.suffix}</div>
              <div class="metric-lbl">${m.label}</div>
            </div>`
          )
          .join('')}
      </div>
      <div class="bio-grid">
        <div class="photo-card" style="min-height:280px;">
          <img src="${bioBw}" alt="Naveen Kumar Dwivedi" style="filter:grayscale(100%) contrast(1.15);" />
        </div>
        <div class="panel">
          ${ARTIST_PROFILE.longBio.map((p) => `<p class="muted" style="margin-bottom:12px;color:#e4e7e0;">${p}</p>`).join('')}
          <p style="font-size:13px;margin-top:8px;"><strong class="accent">Festivals &amp; Highlights:</strong> ${ARTIST_PROFILE.festivals.join(' · ')}</p>
          <p style="font-size:13px;margin-top:6px;"><strong class="accent">Supported By:</strong> ${ARTIST_PROFILE.supportedBy.join(' · ')}</p>
          <p style="font-size:13px;margin-top:6px;"><strong class="accent">Record Labels:</strong> ${ARTIST_PROFILE.labels.join(' · ')}</p>
        </div>
      </div>
    </div>

    <!-- Visual Archive -->
    <div class="section">
      <div class="kicker">02 — Official Photography</div>
      <h2>Visual <span class="accent">Archive</span></h2>
      <div class="gallery-grid">
        <div class="photo-card" style="aspect-ratio:3/3.8;"><img src="${heroPortrait}" alt="Studio Portrait" style="object-position:center top;" /></div>
        <div class="photo-card" style="aspect-ratio:3/3.8;"><img src="${crimsonPhoto}" alt="Editorial Press Portrait" style="object-position:center 20%;" /></div>
        <div class="photo-card" style="aspect-ratio:3/3.8;"><img src="${liveConsole}" alt="Club Floor & Pioneer Console" /></div>
        <div class="photo-card" style="aspect-ratio:3/3.8;"><img src="${studioPhoto}" alt="Producer Studio" style="object-position:center 20%;" /></div>
      </div>
    </div>

    <!-- Discography -->
    <div class="section">
      <div class="kicker">03 — Discography</div>
      <h2>Music <span class="accent">Releases (${ALL_RELEASES.length})</span></h2>
      <div class="two-col">
        ${ALL_RELEASES.map(
          (r, i) => `<div class="list-row">
            <div><strong class="accent">${String(i + 1).padStart(2, '0')}</strong> <strong>${r.title}</strong></div>
            <span class="muted" style="font-size:12px;">${r.credit}</span>
          </div>`
        ).join('')}
      </div>
    </div>

    <!-- Played Alongside & Venues -->
    <div class="section">
      <div class="kicker">04 — Stage Credits &amp; Venues</div>
      <h2>Played <span class="accent">Alongside (${PLAYED_ALONGSIDE.length})</span></h2>
      <div class="tag-wall" style="margin-bottom:26px;">
        ${PLAYED_ALONGSIDE.map((a, i) => `<span style="color:${i % 3 === 0 ? '#fffd01' : '#ffffff'}">${a}</span>`).join(' <span style="color:#fffd01;">/</span> ')}
      </div>
      <h2 style="margin-top:12px;">Performed <span class="accent">At (${VENUES_PERFORMED.length} Venues)</span></h2>
      <div class="two-col">
        ${VENUES_PERFORMED.map(
          (v, i) => `<div class="list-row">
            <span><strong class="accent">${String(i + 1).padStart(2, '0')}</strong> ${v.venue}</span>
            <span class="accent" style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;">${v.city}</span>
          </div>`
        ).join('')}
      </div>
    </div>

    <!-- Press Clippings -->
    <div class="section">
      <div class="kicker">05 — Press &amp; Media Coverage</div>
      <h2>Media <span class="accent">Archive</span></h2>
      <div class="press-grid">
        ${PRESS_CLIPPINGS.slice(0, 3)
          .map(
            (c, i) => `<div class="panel" style="padding:12px;">
              <div class="photo-card" style="aspect-ratio:4/3;margin-bottom:10px;"><img src="${clipImages[i]}" alt="${c.headline}" style="object-position:center top;" /></div>
              <div style="font-size:10px;color:#fffd01;font-weight:700;text-transform:uppercase;">${c.outlet}</div>
              <div style="font-size:13px;font-weight:700;margin-top:4px;">${c.headline}</div>
            </div>`
          )
          .join('')}
      </div>
    </div>

    <!-- Technical Rider & Terms -->
    <div class="section">
      <div class="kicker">06 — Technical Rider &amp; Booking Terms</div>
      <h2>Rider &amp; <span class="accent">Hospitality</span></h2>
      <div class="two-col">
        ${Object.values(TECH_RIDER)
          .map(
            (sec) => `<div class="panel">
              <h3 style="font-size:15px;color:#fffd01;margin-bottom:10px;">${sec.title}</h3>
              ${sec.items.map((it) => `<p style="font-size:12.5px;margin-bottom:6px;"><strong>${it.label}:</strong> <span class="muted" style="font-size:12.5px;">${it.value}</span></p>`).join('')}
            </div>`
          )
          .join('')}
      </div>
    </div>

    <!-- Clean Systematic Contacts & Official Links -->
    <div class="section" style="border-bottom:none;">
      <div class="kicker">07 — Bookings, Official Links &amp; Press Folders</div>
      <h2>Get In <span class="accent">Touch</span></h2>
      <div class="links-grid">
        <a class="link-card" href="${ARTIST_PROFILE.whatsappUrl}" target="_blank">
          <div>WhatsApp Booking<div class="muted" style="font-size:12px;">${ARTIST_PROFILE.bookingPhone}</div></div>
          <span>Book Now ↗</span>
        </a>
        <a class="link-card" href="mailto:${ARTIST_PROFILE.bookingEmail}">
          <div>Booking Email<div class="muted" style="font-size:12px;">${ARTIST_PROFILE.bookingEmail}</div></div>
          <span>Email ↗</span>
        </a>
        <a class="link-card" href="${DRIVE_LINKS.allPressKit}" target="_blank">
          <div>All Press Kit Assets<div class="muted" style="font-size:12px;">Google Drive Folder</div></div>
          <span>Open ↗</span>
        </a>
        <a class="link-card" href="${DRIVE_LINKS.photos}" target="_blank">
          <div>Hi-Res Photos<div class="muted" style="font-size:12px;">Google Drive Folder</div></div>
          <span>Open ↗</span>
        </a>
        <a class="link-card" href="${DRIVE_LINKS.mediaCoverage}" target="_blank">
          <div>Media Coverage<div class="muted" style="font-size:12px;">Google Drive Folder</div></div>
          <span>Open ↗</span>
        </a>
        <a class="link-card" href="${DRIVE_LINKS.rider}" target="_blank">
          <div>Technical Rider Docs<div class="muted" style="font-size:12px;">Google Drive Folder</div></div>
          <span>Open ↗</span>
        </a>
        ${ARTIST_PROFILE.socials
          .map(
            (s) => `<a class="link-card" href="${s.url}" target="_blank">
              <div>${s.name}<div class="muted" style="font-size:12px;">${s.handle}</div></div>
              <span>Open ↗</span>
            </a>`
          )
          .join('')}
      </div>
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'NKD_Official_Press_Kit.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
