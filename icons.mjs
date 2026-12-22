const icons={
  world:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  out:'<path d="M5 19 19 5M6 5h13v13"/>',
  heart:'<path d="M12 21C9 18 2 14 2 8.5A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10 3.5C22 14 15 18 12 21Z"/>',
  hanger:'<path d="M9.6 6.1a2.4 2.4 0 1 1 3.9 1.8c-1 .7-1.5 1.4-1.5 2.7M12 10.6 2.5 17c-1.3.9-.7 2.6.7 2.6h17.6c1.4 0 2-1.7.7-2.6L12 10.6Z"/>',
  layers:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 3v18m0-11h9"/>',
  edit:'<rect x="2.5" y="6" width="15.5" height="15.5" rx="3"/><path d="m3 18 4.5-5a1.4 1.4 0 0 1 2 0l2 2 2-1.7a1.3 1.3 0 0 1 1.8 0l2.7 3M18 1l1.2 3.8L23 6l-3.8 1.2L18 11l-1.2-3.8L13 6l3.8-1.2Z" fill="var(--paper)"/><circle cx="7" cy="10" r=".8"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 19h2"/>',
  apple:'<path fill="currentColor" stroke="none" d="M17.1 1c0 1.4-.5 2.7-1.5 3.7-1 1-2.2 1.6-3.5 1.5-.1-1.3.5-2.7 1.4-3.6 1-1 2.5-1.6 3.6-1.6Zm3.8 15.8c-.5 1.6-1.2 3-2.2 4.3-1 1.3-1.9 2-3.2 1.9-1.3-.1-2.1-.9-3.6-.9-1.6 0-2.4.9-3.7.9-1.4 0-2.4-1-3.3-2.4-2.5-3.5-4.1-9.1-1.4-12.3 1-1.3 2.5-2 4.1-2 1.6 0 2.9 1.1 4 1.1 1 0 2.8-1.3 4.7-1.2 1 0 3 .4 4.3 2.3-3.9 2.4-3.5 6.5.3 8.3Z"/>',
  play:'<g stroke="none"><path fill="#49c5f6" d="M3 1.7 14 12 3 22.3Q2.5 22 2.5 21V3Q2.5 2 3 1.7"/><path fill="#47ce89" d="M3 1.7Q3.7.9 5 1.6l12 6.8-3.8 3.8Z"/><path fill="#ff5252" d="M3 22.3q.7.8 2 .1l12-6.8-3.8-3.8Z"/><path fill="#ffcf51" d="m13 12 3.8-3.8 4.5 2.6q1.6 1.2 0 2.4l-4.5 2.6Z"/></g>',
  arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  tick:'<path d="m4 12 5 5L20 6"/>'
}
export const icon = key => '<svg class="i" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>'
