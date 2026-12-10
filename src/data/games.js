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
    pitch: 'Play as your own face — upload a selfie and bonk 7 bot rivals off a shrinking arena',
    genre: 'Party brawler',
    controls: 'WASD / arrows or touch to move and bonk',
    accent: { from: '#FF2E88', to: '#FFD23F', text: '#FFE873' },
    featured: true,
  }),
  game('stack-rush', {
    title: 'Stack Rush',
    pitch: 'Tap to drop sliding blocks — nail perfect drops for combos and share your tower to your Story',
    genre: 'One-tap stacker',
    controls: 'Tap, click or Space to drop',
    accent: { from: '#2A1460', to: '#FF5EA8', text: '#FFD23F' },
  }),
  game('blob-merge', {
    title: 'Blob Merge',
    pitch: 'Drop cute blobs into a jar — two of a kind merge into a bigger one. Reach the giant blob',
    genre: 'Merge puzzle',
    controls: 'Drag to aim, release to drop · arrows + Space',
    accent: { from: '#FFC2D4', to: '#FF5E8A', text: '#FFC93C' },
  }),
  game('color-sort', {
    title: 'Color Sort',
    pitch: 'Pour balls between tubes until every color has its own — calm, endless puzzle levels',
    genre: 'Sorting puzzle',
    controls: 'Tap a tube, then tap another to pour',
    accent: { from: '#1D2754', to: '#60A5FA', text: '#C084FC' },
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
