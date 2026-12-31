function renderMapApp(state) {
  const m = (records && records.map) || (window.GAME_DATA && window.GAME_DATA.map) || {
    hotelName: "Hotel Palm Crown",
    area: "現在地：ホテル客室",
    venueName: "パーティー会場"
  };

  return `
    <div class="screen map-screen">
      ${renderAppHeader("Map", "go-home")}
      <div class="map-canvas">
        <svg viewBox="0 0 390 620" preserveAspectRatio="xMidYMid slice" class="map-svg" xmlns="http://www.w3.org/2000/svg" aria-label="現在地マップ">
          <rect width="390" height="620" fill="#d9efd6" />
          <polygon points="0,0 265,0 0,340" fill="#a8dff5" />
          <polygon points="390,260 390,620 140,620" fill="#68c6ea" />
          <polygon points="390,235 390,270 110,620 75,620" fill="#f3e6bd" />

          <path d="M90,415 C115,390 155,400 160,435 C165,465 135,485 110,470 C85,455 75,435 90,415 Z" fill="#9bd8f0" />
          <path d="M275,270 C305,250 345,255 340,285 C335,310 300,320 280,305 C265,295 260,280 275,270 Z" fill="#9bd8f0" />
          <ellipse cx="305" cy="215" rx="22" ry="12" transform="rotate(-35 305 215)" fill="#b7e4c7" />
          <ellipse cx="62" cy="520" rx="28" ry="18" transform="rotate(-25 62 520)" fill="#b7e4c7" />

          <line x1="-15" y1="365" x2="295" y2="-10" stroke="#c8d0d6" stroke-width="26" />
          <line x1="-15" y1="365" x2="295" y2="-10" stroke="#e9eef1" stroke-width="20" />
          <line x1="-15" y1="365" x2="295" y2="-10" stroke="#cfd6dc" stroke-width="1.5" stroke-dasharray="6,6" />

          <path d="M135,175 Q175,190 185,235 Q195,275 155,315 Q120,350 95,390" fill="none" stroke="#eef1f3" stroke-width="9" stroke-linecap="round" />
          <path d="M170,130 Q215,155 245,195 Q275,230 250,275" fill="none" stroke="#eef1f3" stroke-width="7" stroke-linecap="round" />
          <path d="M95,390 Q70,455 125,495 Q180,530 225,470" fill="none" stroke="#eef1f3" stroke-width="6" stroke-linecap="round" />

          <g fill="#f7efe3" stroke="#dfd3c0" stroke-width="2">
            <path d="M95,380 L150,315 L175,335 L120,400 Z" />
            <path d="M60,365 L105,330 L128,358 L83,393 Z" />
            <path d="M150,315 L235,230 L262,258 L177,343 Z" />
            <circle cx="206" cy="286" r="17" fill="#fdfaf5" />
            <path d="M235,230 L295,180 L330,210 L270,260 Z" />
            <path d="M285,155 L340,120 L365,155 L310,190 Z" />
          </g>
        </svg>

        <div class="map-venue-pin" style="left: 71%; top: 31%;">
          <span class="map-venue-dot"></span>
          <span class="map-venue-label">${m.venueName}</span>
        </div>

        <div class="map-user-marker" style="left: 52.8%; top: 46.1%;" title="現在地">
          <span class="map-pulse"></span>
          <span class="map-accuracy"></span>
          <span class="map-dot"></span>
        </div>

        <div class="map-scale">
          <span>50 m</span>
          <div class="map-scale-bar"></div>
        </div>
      </div>

      <div class="map-sheet">
        <div class="map-sheet-handle"></div>
        <div class="map-sheet-title">${m.hotelName}</div>
        <div class="map-sheet-sub">${m.area}</div>
      </div>
    </div>
  `;
}
