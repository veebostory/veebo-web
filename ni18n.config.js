const supportedLngs = ["en", "es", "de", "el", "fr"];

export const ni18nConfig = {
  fallbackLng: supportedLngs,
  supportedLngs,
  ns: ["translation"],
  react: {
    useSuspense: false,
  },
};
