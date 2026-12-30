import chroma from 'chroma-js'
import { PRIMARY_COLORS } from '../lib/auroraThemes'

// Each project card takes the aurora palette colour nearest its old hue. The palette
// itself is too dark for text on the navy background (red is 3.9:1), so cards keep its
// hue and lift the lightness: the title at 0.74 OKLab lightness (as bright as the old
// card colours, all 7:1+), the description as a pale tint.
function tones(hex) {
  const [l, c, h] = chroma(hex).oklch()
  return {
    color: chroma.oklch(Math.max(l, 0.74), c, h).hex(),
    lightColor: chroma.oklch(0.9, 0.07, h).hex(),
  }
}
const { red, yellow, green } = PRIMARY_COLORS
// Colours the palette doesn't have, made in its style: the same lightness (0.56) as
// its red, green and blue. Flatcade's old teal sat nearest green, which Toqui already
// has, so it gets a teal halfway between green and blue. Huntr keeps a purple, as
// vivid as the palette's red and blue (0.2 chroma).
const teal = chroma.oklch(0.56, 0.11, 200).hex()
const purple = chroma.oklch(0.56, 0.2, 300).hex()

export default [
  {
    title: "Huntr",
    description: "A CRM for the job search. Huntr helps job seekers organize their job search. It's a web application, mobile application and chrome extension.",
    link: "https://huntr.co",
    ...tones(purple)
  },
  {
    title: "Toqui",
    description: "An app to organize soccer pools (quinielas) with friends. Predict match results, compete on leaderboards, and settle bragging rights.",
    link: "https://toqui.app",
    ...tones(green)
  },
  {
    title: "Airstrip",
    description: "A free, privacy-first cash flow forecasting tool for SaaS startups. Model MRR, churn, expenses, and payroll across 60 months entirely in the browser.",
    link: "https://getairstrip.com/",
    ...tones(yellow)
  },
  {
    title: "Flatcade",
    description: "Simple arcade games using a flat ui color palette.",
    link: "https://flatcade.renniehaylock.com",
    ...tones(teal)
  },
  {
    title: "Ferret",
    description: "A visually driven way to discover local bars, restaurants, and cafés.",
    link: "https://drive.google.com/file/d/0B1V5eZaQlxbWb05NN0dkMjY0VTQ/view?usp=sharing",
    ...tones(red)
  }
]
