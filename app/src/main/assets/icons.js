const paths = {
  sound:'M3 9h4l5-4v14l-5-4H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
  mark:'M12 2 22 12 12 22 2 12ZM12 2 9 12.5 12 22M2 12l7 .5L22 12',
  fire:'M13 2c1 5-3 6-2 10 2-1 3-3 4-5 4 4 6 8 3 12-3 4-10 4-13-1-2-4 0-8 3-11-1 4 0 5 1 6 0-4 4-7 4-11Z',
  today:'M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4Z',
  stats:'M4 20h16M6 16v-4m6 4V4m6 12V8',
  bell:'M5 16c2-2 2-4 2-7a5 5 0 0 1 10 0c0 3 0 5 2 7l1 1H4ZM10 20a2.4 2.4 0 0 0 4 0',
  arrow:'M4 12h15m-6-6 6 6-6 6', left:'m14 6-6 6 6 6', right:'m10 6 6 6-6 6',
  book:'M4 4h12a3 3 0 0 1 3 3v13H6a2 2 0 0 1-2-2Zm0 13c0-1 1-2 3-2h12M8 4v11',
  pen:'m4 16-1 5 5-1L20 8l-4-4ZM14 6l4 4',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l4 2',
  check:'m4 12 5 5L20 6', close:'m6 6 12 12M18 6 6 18',
  calendar:'M4 6h16v15H4ZM8 3v6m8-6v6M4 11h16',
  trophy:'M8 3h8v6c0 6-8 6-8 0ZM8 5H4v2c0 3 2 4 5 4m7-6h4v2c0 3-2 4-5 4m-3 2v5m-4 3h8m-7 0 3-3 3 3',
  target:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 12h.1',
  undo:'M4 10h10a6 6 0 0 1 0 12m-10-12 5-5m-5 5 5 5',
  eraser:'m3 14 10-11 8 7-10 11H9ZM8 9l8 7m-5 5h10',
  sparkle:'m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z',
  grid:'M3 8h18M3 16h18M8 3v18m8-18v18',
  calc:'M5 3h14v18H5Zm3 4h8m-8 5h2m3 0h2m-7 4h2m3 0h2M2 22 22 2',
  time:'M3 12c3-8 7-8 11 0s8 7 8 0-4-7-8 0-8 7-11 0Z',
  trash:'M3 6h18m-16 0 1 15h12l1-15M9 6V3h6v3',
};
function icon(name, size=22) {
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
}

