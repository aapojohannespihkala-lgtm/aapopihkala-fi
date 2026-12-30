export const site = {
  name: 'Aapo Pihkala',

  url: 'https://aapopihkala.fi',

  // Editorial archive: do not generate or list public article pages.
  publicArticlesEnabled: false,

  linkedinUrl:
    'https://fi.linkedin.com/in/aapo-pihkala',

  analyticsMeasurementId:
    'G-4K1BDDX69E',

  metaImage:
    '/graphics/metakuva1.png',

  languages: {
    fi: {
      code: 'fi',
      locale: 'fi-FI',
      openGraphLocale: 'fi_FI',
      homePath: '/',
    },

    en: {
      code: 'en',
      locale: 'en-GB',
      openGraphLocale: 'en_GB',
      homePath: '/en/',
    },
  },
} as const;

export type SiteLanguage =
  keyof typeof site.languages;
