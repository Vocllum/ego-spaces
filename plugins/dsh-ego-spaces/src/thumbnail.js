// Copy only the rendered page on an explicit trip to the overview.
export function thumbnail(img) {
  if (!img?.naturalWidth || !img.naturalHeight) return null
  const scale = Math.min(1, 768 / img.naturalWidth, 768 / img.naturalHeight)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
  try {
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', 0.8)
  } catch {
    return null
  }
}
