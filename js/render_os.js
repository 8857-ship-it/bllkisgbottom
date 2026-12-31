(function () {
  const GAME_DATA = window.GAME_DATA || {};
  const cfg = GAME_DATA.config || {};
  const scenarios = (GAME_DATA.scenarios && GAME_DATA.scenarios.routes) || {};

  const APP_ICONS = {
    talk: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ico-talk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#53e35e"/>
            <stop offset="100%" stop-color="#14b83f"/>
          </linearGradient>
        </defs>
        <rect width="60" height="60" fill="url(#ico-talk)"/>
        <path d="M30 14C19.5 14 11 20.6 11 28.7c0 5.1 3.4 9.6 8.6 12.2l-1.4 5.9c-.2.7.5 1.3 1.2.9l7.1-4.1c1.1.1 2.3.2 3.5.2 10.5 0 19-6.6 19-14.7S40.5 14 30 14z" fill="#ffffff"/>
        <rect x="21" y="25.2" width="18" height="2.8" rx="1.4" fill="#1ec147"/>
        <rect x="21" y="30.5" width="12" height="2.8" rx="1.4" fill="#1ec147"/>
      </svg>
    `,
    chat: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ico-chat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2edb9e"/>
            <stop offset="100%" stop-color="#0d9468"/>
          </linearGradient>
        </defs>
        <rect width="60" height="60" fill="url(#ico-chat)"/>
        <path d="M30 13.5c-9.1 0-16.5 7.1-16.5 15.8 0 3.1.9 6 2.6 8.4L14 45.8l8.5-2.3c2.3 1.1 4.8 1.6 7.5 1.6 9.1 0 16.5-7.1 16.5-15.8S39.1 13.5 30 13.5z" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M21 29.8l3.8 3.8 7.6-8.4" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M28.2 32.8l1.6 1.6 7.8-8.6" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
      </svg>
    `,
    sms: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ico-sms" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6af27e"/>
            <stop offset="100%" stop-color="#22c144"/>
          </linearGradient>
        </defs>
        <rect width="60" height="60" fill="url(#ico-sms)"/>
        <path d="M30 14.5C19.8 14.5 11.5 21 11.5 29c0 8 8.3 14.5 18.5 14.5 2.4 0 4.6-.3 6.7-1 2.7 1.8 6.4 3 9.2 3.1-1.9-1.9-3-4-3.3-5.8 3.6-2.7 5.9-6.5 5.9-10.8 0-8-8.3-14.5-18.5-14.5z" fill="#ffffff"/>
      </svg>
    `,
    mail: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ico-mail" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3cb4ff"/>
            <stop offset="100%" stop-color="#1668f3"/>
          </linearGradient>
        </defs>
        <rect width="60" height="60" fill="url(#ico-mail)"/>
        <rect x="11" y="17" width="38" height="26" rx="4.5" fill="#ffffff"/>
        <path d="M12.6 40.8l11.2-10.2M47.4 40.8L36.2 30.6" fill="none" stroke="#bfd8ff" stroke-width="2" stroke-linecap="round"/>
        <path d="M12.6 19.2L30 32.5 47.4 19.2" fill="none" stroke="#1e7bf5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    gram: `
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ico-gram" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stop-color="#ffce54"/>
            <stop offset="48%" stop-color="#f74e6e"/>
            <stop offset="100%" stop-color="#8b3dff"/>
          </linearGradient>
        </defs>
        <rect width="60" height="60" fill="url(#ico-gram)"/>
        <rect x="14" y="14" width="32" height="32" rx="9.5" fill="none" stroke="#ffffff" stroke-width="3.6"/>
        <circle cx="30" cy="30" r="7.5" fill="none" stroke="#ffffff" stroke-width="3.6"/>
        <circle cx="39.6" cy="20.4" r="2.2" fill="#ffffff"/>
      </svg>
    `,
    map: `
      <svg viewBox="0 0 60 60" xmlns="
