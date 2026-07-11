// Minimal inline-SVG icon set (24x24 viewBox, stroke-based, currentColor).
const ICONS = {
  telescope: '<path d="M3 21l6-9M13 4l7 12-15 4 3-9 5-7z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="7" cy="17" r="1.4" fill="currentColor"/>',
  "phone-fill": '<path d="M6.6 2.9l3 1.1c.5.2.8.7.7 1.2l-.7 3a1.2 1.2 0 0 1-.6.8l-1.7 1c1 2 2.6 3.6 4.6 4.6l1-1.7c.2-.3.5-.5.8-.6l3-.7c.5-.1 1 .2 1.2.7l1.1 3c.2.6 0 1.2-.5 1.5-1 .7-2.3 1.1-3.6 1-5.6-.4-10.3-5.1-10.7-10.7-.1-1.3.3-2.6 1-3.6.3-.5.9-.7 1.4-.6z" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M12 7v5l3.5 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  "arrow-right": '<path d="M4 12h16M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  "chevron-left": '<path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  bubble: '<path d="M4 5h16v10H9l-4 4V5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/>',
  "circle-info": '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><rect x="11" y="10" width="2" height="6" rx="1" fill="currentColor"/><circle cx="12" cy="7.2" r="1.1" fill="currentColor"/>',
  "circle-check-fill": '<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M8 12.3l2.6 2.6L16.2 9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  "document-text": '<path d="M7 3h7l4 4v14H7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/><path d="M10 12h6M10 16h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  download: '<path d="M12 4v10m0 0l-4-4m4 4l4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M5 18h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  share: '<circle cx="18" cy="5" r="2.4" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="6" cy="12" r="2.4" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="18" cy="19" r="2.4" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M8.2 10.8L15.8 6.6M8.2 13.2l7.6 4.2" stroke="currentColor" stroke-width="1.6"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.6" fill="none"/>',
  "circle-question": '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .8-1 1.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="12" cy="17" r="1" fill="currentColor"/>',
  eye: '<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="1.6" fill="none"/>',
  compass: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M15 9l-2 6-4-2 2-6z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" fill="none"/>',
  book: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5v-13z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5v-13z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/>',
  circle: '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.8" fill="none"/>',
  "circle-dot": '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>',
  "circle-point": '<circle cx="12" cy="12" r="8" fill="currentColor"/>',
  warning: '<path d="M12 3.5l9.5 16.5H2.5L12 3.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/><rect x="11" y="9.5" width="2" height="5.5" rx="1" fill="currentColor"/><circle cx="12" cy="17" r="1.1" fill="currentColor"/>',
};

function icon(name, size) {
  const s = size || 20;
  const body = ICONS[name] || ICONS["circle-question"];
  return `<span class="icon" style="width:${s}px;height:${s}px"><svg viewBox="0 0 24 24">${body}</svg></span>`;
}
