// Logos are flattened to one ink tone so mixed brand colours read as a calm, even row.
// brightness-0 also blackens white shapes drawn inside a logo (Shopify's S); with keepWhiteDetails the logo is
// greyscaled and thresholded instead: colours go to near-black, white stays white.
export const monoLogoClass = (keepWhiteDetails?: boolean) =>
  keepWhiteDetails ? "[filter:grayscale(1)_brightness(0.6)_contrast(6)]" : "brightness-0";
