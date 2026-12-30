// Looks for the aurora background (lib/aurora.js). Every theme shares the motion and
// shape settings in BASE and sets its own palette and type.

const BASE = {
  aurora: [0.15, 4.7, 0.32], // height, rays, curl
  hem: 0.5, // the aurora's lower edge when there's no element to keep clear of
  // How far above that element the lower edge sits, in field units. The edge waves
  // well below it, so this keeps even the lowest dip clear: measured 15-45px from the
  // content across phone, laptop and wide screens. A page can add more in CSS with
  // --aurora-gap (the landing page does, in styles/Home.module.css).
  clearance: 0.4,
  water: [0.1, 1.55, 0.4, 1], // amount, swell, pace, light
  trail: [0.49, 0.11], // pointer trail: amount, reach
  zoom: 0.41,
  strength: 0.82,
  contrast: 0.4, // how quickly characters get denser as the aurora brightens
  speed: 0.36,
  seed: 32, // picks the starting moment of the animation
  // The characters are a few pixels tall, so they need full Retina resolution: at 1x
  // they break up into blocky, gappy shapes.
  maxDpr: 2,
  fps: 30, // the aurora moves slowly, so 30fps looks the same as 60 for half the work
}

// The default palette, exported so the rest of the site (e.g. project cards in
// data/projects.js) can match the aurora.
export const PRIMARY_COLORS = {
  red: '#d02c2a',
  yellow: '#f8c20d',
  green: '#008d2f',
  blue: '#2c6be7',
}

// Red, yellow, green and blue. The default.
export const PRIMARY = {
  ...BASE,
  colors: Object.values(PRIMARY_COLORS), // order matters: it's the colour ramp
  charSize: 10.5, // character cell height in CSS pixels
  // Characters darker than keep[0] (OKLab lightness, 0-1) are dropped, and brighter
  // than keep[1] fully drawn. Red, green and blue sit at 0.56, so this sits below that.
  keep: [0.32, 0.44],
}

// Purple, green and yellow in smaller type.
export const SOFT = {
  ...BASE,
  colors: ['#a290ff', '#2ecc71', '#f8e71e'],
  charSize: 6,
  keep: [0.5, 0.62], // the palette's darkest colour sits at 0.72
}
