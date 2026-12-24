/** Single source of truth for business details. Do not repeat these in components. */
export const restaurant = {
  name: "Villa Azzura",

  instagramUrl: "https://www.instagram.com/villa_azzura_/",
  instagramHandle: "@villa_azzura_",

  googleMapsUrl: "https://maps.app.goo.gl/JfsCd47KwkUUzecA9",

  googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJxSrg79cz_RIR4YXkQ358eO0",

  address: {
    street: "18 Av. Salah Ben Youssef",
    postalCode: "A 1013",
    country: "Tunisia",
    countryCode: "TN",
    full: "18 Av. Salah Ben Youssef, A 1013, Tunisia",
  },

  phone: "+21654166167",
  phoneDisplay: "+216 54 166 167",

  // The "every day" label is translated in src/messages.
  openingHours: { opens: "07:30", closes: "00:00" },

  coordinates: { latitude: 36.845683630660766, longitude: 10.15804552642914 },
} as const;

export const hoursDisplay = `${restaurant.openingHours.opens}–${restaurant.openingHours.closes}`;

export const mapEmbedUrl = (locale: string) =>
  `https://www.google.com/maps?q=${restaurant.coordinates.latitude},${restaurant.coordinates.longitude}&z=16&hl=${locale}&output=embed`;

/** Public URL, known once deployed. Set NEXT_PUBLIC_SITE_URL to the final domain. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);
