(() => {
  const symbols = {
    loupe: '<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6m-3-3v6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4m8-4v4M3 10h18m-12 5 2 2 4-4"/>',
    menu: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
    pause: '<path d="M8 5v14M16 5v14" stroke-width="5"/>',
    sound: '<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
    mute: '<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6l-6 6"/>',
    zen: '<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11ZM17 3v5m-2.5-2.5h5"/>',
    bulb: '<path d="M9 18h6M10 21h4M9 15C9 12 6 12 6 8a6 6 0 0 1 12 0c0 4-3 4-3 7Z" fill="#fff5c6"/><path d="M1 5l1 1M1 12l2-1M23 5l-1 1M23 12l-2-1M12 15v-5l2-2m-2 2-2-2"/>',
    clock: '<circle cx="12" cy="13" r="8.5"/><path d="M12 8v5l3 1M10 1h4m4 4 2-2"/>',
    fire: '<path d="M4 13Q4 9 8 6q-1 5 2 5 5-3 1-10 12 8 9 15C16 26 3 23 4 13" stroke="none" fill="#ff7147"/><path fill="#ffe779" stroke="none" d="M9 18q0-2 4-6 6 9 0 10-4 0-4-4"/>',
    star: '<path fill="currentColor" d="M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1Z"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
    play: '<path d="M6 4v16l13-8Z" fill="currentColor"/>',
    back: '<path d="M21 12H3m8-8-8 8 8 8"/>',
    retry: '<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>',
    rays: '<path d="M4 4l9 5M1 13h9M5 21l8-5" stroke-width="3"/>'
  };
  OddPair.icon = name => `<svg class="icon ${name}" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none">${symbols[name]}</svg>`;
  OddPair.button = (action, label, content, style='') =>
    `<button data-action="${action}" aria-label="${label}" class="${style}">${content}</button>`;
  OddPair.number = n => n.toLocaleString('en-US');
  OddPair.stars = n => '<span class="stars">' + [1,2,3].map(i =>
    `<i class="${i<=n?'lit':''}" style="--i:${i}">${OddPair.icon('star')}</i>`).join('') + '</span>';
})();
