// Hand-drawn on a 24-unit grid. Keep the original SVG slot for sizing and local overrides.
const dots='M3 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0'
const vertical='M10.5 5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M10.5 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M10.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0'
const discord={
 ellipsis:dots,
 'message-circle':'M12 2C6 2 1.5 6.1 1.5 11.6c0 2.4.9 4.5 2.4 6.1L2 21.3q-.5 1.2.9 1l5.8-1.6c1 .3 2.1.5 3.3.5 6 0 10.5-4.1 10.5-9.6S18 2 12 2Z',
 'phone-call':'M4 2h3q1 0 1.3 1l1.5 4q.3.9-.5 1.7L7.6 10.4q2 4 6 6l1.7-1.7q.8-.8 1.7-.5l4 1.5q1 .3 1 1.3v3q0 2-2 2C10 22 2 14 2 4q0-2 2-2ZM13 2q9 0 9 9h-2q0-7-7-7ZM13 6q5 0 5 5h-2q0-3-3-3Z',
 video:'M3 5h11q2 0 2 2v10q0 2-2 2H3q-2 0-2-2V7q0-2 2-2ZM18 9l4-3q1-.7 1 .6v10.8q0 1.3-1 .6l-4-3Z',
 'user-plus':'M8 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 1 1 0-9ZM1 20q0-6 7-6t7 6v1H1ZM18 7h2v3h3v2h-3v3h-2v-3h-3v-2h3Z',
 users:'M8 3a4 4 0 1 0 .01 0M1 20q0-6.5 7-6.5t7 6.5v1H1ZM14 4q1.2 3.4-.7 6.8A4 4 0 1 0 14 4M15 13q3 2.5 2 8h6q0-8-8-8',
 'gamepad-2':'M7 5h10c3 0 4 3 5 8l1 5q0 3-3 3l-5-4H9l-5 4q-3 0-3-3l1-5q1-8 5-8ZM6 8v2H4v2h2v2h2v-2h2v-2H8V8ZM14 12a1.3 1.3 0 1 0 .01 0M17 9a1.3 1.3 0 1 0 .01 0',
 smile:'M12 1a11 11 0 1 0 .01 0M7 7a1.6 2 0 1 0 .01 0M16 7a1.6 2 0 1 0 .01 0M5 14h14q-1 6-7 6t-7-6',
 pencil:'M3 15 15 3l6 6-12 12-7 1ZM17 2q2-2 4 0l1 1q2 2 0 4ZM5 16l-1 4 4-1Z',
 'chevron-right':'M8 5l2-2 9 9-9 9-2-2 7-7Z'
}
const twitch={
 ellipsis:vertical,
 'chevron-left':'M15.5 3 6.5 12l9 9 1.6-1.6-7.4-7.4 7.4-7.4Z',
 heart:'M2 5l3-3h5l2 2 2-2h5l3 3v7L12 22 2 12ZM4 6v5l8 8 8-8V6l-2-2h-3l-3 3-3-3H6Z',
 play:'M5 2v20l16-10Z',
 'volume-2':'M2 8h4l6-5v18l-6-5H2ZM14 8l1.5-1.5a7.5 7.5 0 0 1 0 11L14 16a5.6 5.6 0 0 0 0-8M17 5l1.4-1.4a11.6 11.6 0 0 1 0 16.8L17 19a9.7 9.7 0 0 0 0-14',
 settings:'M9 2h6l.5 3 2 1 3-.8 2.5 5-2.5 2v1.6l2 2-3 4.5-3-1-2 1-.5 2H9l-.5-2-2-1-3 1-3-4.5 2.5-2v-2l-2-2 2.5-5L6.5 6l2-1ZM12 7a5 5 0 1 0 .01 0',
 maximize:'M2 2h8v3H5v5H2ZM14 2h8v8h-3V5h-5ZM2 14h3v5h5v3H2ZM19 14h3v8h-8v-3h5Z',
 'share-2':'M11 1h2l6 6-1.5 1.5L13 4v11h-2V4L6.5 8.5 5 7ZM3 10h5v2H5v8h14v-8h-3v-2h5v12H3Z',
 home:'M2 10 12 1l10 9v12h-8v-7h-4v7H2ZM4 11v9h4v-7h8v7h4v-9l-8-7Z',
 search:'M10 1a9 9 0 1 0 5.55 16.1L21.5 23l1.5-1.5-5.9-5.95A9 9 0 0 0 10 1ZM10 3a7 7 0 1 0 .01 0',
 plus:'M11 3h2v8h8v2h-8v8h-2v-8H3v-2h8Z',
 bell:'M11 1h2v2q6 1 6 8v4l2 2v2H3v-2l2-2v-4q0-7 6-8ZM6 17h12l-1-1v-5q0-6-5-6t-5 6v5ZM9 20h6q0 3-3 3t-3-3',
 'user-round':'M12 1a11 11 0 1 0 .01 0M12 3a9 9 0 1 0 .01 0M12 5a4 4 0 1 0 .01 0M5 19q7-10 14 0l-2 1q-5-7-10 0Z'
}
const steam={
 ellipsis:dots,'ellipsis-vertical':vertical,'user-plus':discord['user-plus'],
 'chevron-down':'M4 8h16l-8 9Z',
 tag:'M2 2h10l11 11-10 10L2 12ZM7 5a2 2 0 1 0 .01 0',
 newspaper:'M4 2h18v18q0 2-2 2H3q-2 0-2-2V7h2v12q0 1 1 1ZM7 5v6h6V5ZM15 5v2h5V5ZM15 9v2h5V9ZM7 13v2h13v-2ZM7 17v2h13v-2Z',
 shield:'M12 1Q7 4 2 4v6q0 8 10 13 10-5 10-13V4Q17 4 12 1Z',
 bell:'M10 3q2-4 4 0 5 1 5 9v2l2 3v2H3v-2l2-3v-2q0-8 5-9M9 20h6a3 3 0 0 1-6 0',
 menu:'M2 4h20v2.5H2ZM2 11h20v2.5H2ZM2 18h20v2.5H2Z',
 crown:'M1 5l6 4 5-7 5 7 6-4-3 13H4ZM4 20h16v2H4ZM12 8l-3 4 3 4 3-4Z',
 diamond:'M1 9l5-6h12l5 6-11 13ZM5 10h4l2 7ZM10 10h4l-2 8ZM15 10h4l-6 7ZM9 8h6l-3-4Z',
 star:'M12 1l3 7 8 .8-6 5.2 2 8-7-4.2L5 22l2-8-6-5.2L9 8Z',
 'gamepad-2':'M6 4q-4 0-5 10l-1 4q0 4 4 3l5-5h6l5 5q4 1 4-3l-1-4Q22 4 18 4ZM6 7v2H4v2h2v2h2v-2h2V9H8V7ZM15 10a1.4 1.4 0 1 0 .01 0M18 7a1.4 1.4 0 1 0 .01 0',
 trophy:'M5 2h14v2h4v3q0 6-6 6l-3 3v3h4v3H6v-3h4v-3l-3-3Q1 13 1 7V4h4ZM3 6q0 5 3 5L5 6ZM21 6h-2l-1 5q3 0 3-5ZM8 4q0 6 3 8L10 4Z',
 headphones:'M2 12a10 10 0 0 1 20 0v7q0 3-3 3h-3V11h4a8 8 0 0 0-16 0h4v11H5q-3 0-3-3Z'
}
export function drawGlyph(svg,site,key){
 const d=[discord,twitch,steam][site]?.[key]
 if(!d)return false
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 path.setAttribute('d',d)
 path.setAttribute('fill-rule','evenodd')
 path.setAttribute('fill','currentColor')
 path.setAttribute('stroke','none')
 svg.replaceChildren(path)
 svg.classList.add('studioGlyph')
 return true
}
