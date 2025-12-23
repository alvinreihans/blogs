// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'alvinreihans';
export const SITE_DESCRIPTION = 'A journal about alvinreihans coding journey.';
export const TWITTER_HANDLE = '@alvinreihans';
export const MY_NAME = 'alvinreihans';

// setup in astro.config.mjs
const BASE_URL = new URL(import.meta.env.SITE);
export const SITE_URL = BASE_URL.origin;
