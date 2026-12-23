interface Redirect {
  source: string;
  destination: string;
  permanent: boolean;
}

/** Every address the older versions of the site used, and where it lives now. */
export const redirects: Redirect[] = [
  { source: '/work', destination: '/portfolio', permanent: true },
  { source: '/work/cup-o-tal', destination: '/portfolio', permanent: true },
  { source: '/work/:slug', destination: '/portfolio#:slug', permanent: true },
  { source: '/labs', destination: '/portfolio#games', permanent: true },
  // Temporary, because the game may get a working build again.
  { source: '/labs/ninja-runner', destination: '/portfolio#ninja-runner', permanent: false },
  { source: '/services', destination: '/work-with-me', permanent: true },
  { source: '/theosCelebration', destination: '/labs/theos-celebration', permanent: true },
  { source: '/kingAndCountry', destination: '/labs/king-and-country', permanent: true },
  {
    source: '/ninjaRunner-fe841c48-99a4-47d2-b9cc-fecb75e6c88f',
    destination: '/portfolio#ninja-runner',
    permanent: false
  },
  { source: '/profile', destination: '/', permanent: true },
  { source: '/external', destination: '/', permanent: true }
];
