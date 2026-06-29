export function isValidUrl(str) {
  try { const u = new URL(str); return u.protocol === 'http:' || u.protocol === 'https:' }
  catch { return false }
}

export function detectPlatform(url) {
  if (!url) return null
  const l = url.toLowerCase()
  if (l.includes('youtube.com') || l.includes('youtu.be')) return { name: 'YouTube', color: '#FF0000' }
  if (l.includes('twitter.com') || l.includes('x.com'))    return { name: 'X / Twitter', color: '#1DA1F2' }
  if (l.includes('instagram.com'))  return { name: 'Instagram', color: '#E1306C' }
  if (l.includes('tiktok.com'))     return { name: 'TikTok', color: '#69C9D0' }
  if (l.includes('facebook.com'))   return { name: 'Facebook', color: '#1877F2' }
  if (l.includes('vimeo.com'))      return { name: 'Vimeo', color: '#1AB7EA' }
  if (l.includes('twitch.tv'))      return { name: 'Twitch', color: '#9146FF' }
  if (l.includes('soundcloud.com')) return { name: 'SoundCloud', color: '#FF5500' }
  if (l.includes('reddit.com'))     return { name: 'Reddit', color: '#FF4500' }
  return { name: 'Web', color: '#A78BFA' }
}
