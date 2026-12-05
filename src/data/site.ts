// Single place for business details. Leave a social URL empty ('') to hide its icon.
export const SITE = {
  name: 'HM Creative AI',
  phones: [
    { label: '+880 1848-181117', href: 'tel:+8801848181117' },
    { label: '+880 1923-651113', href: 'tel:+8801923651113' },
  ],
  email: 'contact.hmcreativeai@gmail.com',
  social: { facebook: 'https://www.facebook.com/hmcreativeai', instagram: '', tiktok: '' } as Record<string, string>,
}
export const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'vision', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

/* hero intro video: paste the YouTube video ID here (the part after v=). Empty = placeholder slot, nothing loads. */
export const VIDEO_ID = 'Tu83ww1_alI'
