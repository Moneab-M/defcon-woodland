// These five photographs are pending client publication approval (SRS 318/411).
// Vite serves the source files in development. Production builds have no URLs
// or asset imports for them. See docs/image-asset-inventory.md for attribution.
const reviewFolder = `${import.meta.env.BASE_URL}src/assets/review`;

export const reviewPhotos = import.meta.env.DEV ? {
  chickadee: `${reviewFolder}/black-capped-chickadee.jpg`,
  brackenFern: `${reviewFolder}/bracken-fern.jpg`,
  yellowBirch: `${reviewFolder}/yellow-birch-bark.jpg`,
  fungi: `${reviewFolder}/mushrooms-on-dead-log.jpg`,
  mission: `${reviewFolder}/regenerating-woodland.jpg`,
} : {};
