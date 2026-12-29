// A2. Taper the overlapping lenses while matching Hermes' two-unit strokes.
const path =
  'M4 3h7v2h-7z M4 19h7v2h-7z M2 5h2v2h-2z M2 17h2v2h-2z M0 7h2v10h-2z M11 5h2v2h-2z M11 17h2v2h-2z M9 7h2v2h-2z M9 15h2v2h-2z M8 9h2v6h-2z M13 7h2v2h-2z M13 15h2v2h-2z M14 9h2v6h-2z M13 3h3v2h-3z M13 19h3v2h-3z M16 5h2v2h-2z M16 17h2v2h-2z M18 7h2v10h-2z M22 5h2v14h-2z'
export const mark =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="${path}"/></svg>`,
  )
export const glyph = 'ego-spaces-pixel'
export function installMark(ctx) {
  const sheet = document.createElement('style')
  sheet.textContent = `i.codicon.codicon-${glyph}{width:1em;height:1em;display:inline-block;flex:none;background-color:currentColor;mask:url("${mark}") center/contain no-repeat}i.codicon.codicon-${glyph}::before{content:none}`
  document.head.appendChild(sheet)
  ctx.onDispose(() => sheet.remove())
}
