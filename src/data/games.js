// Catalog for the Arcade section. Each game is a single self-contained HTML file in /public/games.
// `accent` drives the card gradient (used as a fallback when the poster is missing).
const game = (slug, rest) => ({
  slug,
  poster: `/games/posters/${slug}.jpg`,
  src: `/games/${slug}.html`,
  featured: false,
  ...rest,
})

export const games = [
  game('bonk-arena', {
    title: 'Bonk Arena',
    pitch: 'Play as your own face — upload a selfie and bonk 7 CPU rivals off a shrinking arena',
    genre: 'Party brawler',
    controls: 'WASD / arrows or touch to move and bonk',
    accent: { from: '#FF2E88', to: '#FFD23F', text: '#FFE873' },
    featured: true,
  }),
  game('orbitwake', {
    title: 'Orbitwake',
    pitch: 'One-button comet hopping between dying stars',
    genre: 'One-button arcade',
    controls: 'Tap, click or Space to launch',
    accent: { from: '#2B1B6B', to: '#FFB547', text: '#FFC970' },
  }),
  game('kitebound', {
    title: 'Kitebound',
    pitch: 'Steer a paper kite through gulls, storms and gusts',
    genre: 'Endless flyer',
    controls: 'Drag, move the mouse or arrow keys to steer',
    accent: { from: '#FF7A6B', to: '#6EC8FF', text: '#FFB3A8' },
  }),
  game('gloamwatch', {
    title: 'Gloamwatch',
    pitch: 'Sweep a lighthouse beam to burn back shadow creatures',
    genre: 'Survival defence',
    controls: 'Aim with mouse or A/D · hold to focus the beam',
    accent: { from: '#0D1B3D', to: '#F2C14E', text: '#F5D27A' },
  }),
]

export const featuredGame = games.find((g) => g.featured) || games[0]

export const findGame = (slug) => games.find((g) => g.slug === slug)

export const playUrl = (slug) => `${window.location.origin}${window.location.pathname}#play-${slug}`
