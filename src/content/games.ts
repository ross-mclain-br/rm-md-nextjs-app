export interface Game {
  slug: string;
  title: string;
  description: string;
  build: {
    loaderUrl: string;
    dataUrl: string;
    frameworkUrl: string;
    codeUrl: string;
  };
}

/** Unity builds that run in the browser. Ninja Runner's build is broken, so it isn't listed. */
export const games: Game[] = [
  {
    slug: 'theos-celebration',
    title: 'Celebration at Theo’s',
    description: 'Gather party supplies without getting caught. Made in a 48-hour game jam.',
    build: {
      loaderUrl: '/unity/celebrationAtTheos/build/WEBGLBUILD12.loader.js',
      dataUrl: '/unity/celebrationAtTheos/build/webgl.data',
      frameworkUrl: '/unity/celebrationAtTheos/build/build.framework.js',
      codeUrl: '/unity/celebrationAtTheos/build/build.wasm'
    }
  },
  {
    slug: 'king-and-country',
    title: 'King and Country',
    description: 'Medieval village sim where you manage resources and the villagers who gather them.',
    build: {
      loaderUrl: '/unity/kingCountry/build/Build.loader.js',
      dataUrl: '/unity/kingCountry/build/webgl.data',
      frameworkUrl: '/unity/kingCountry/build/build.framework.js',
      codeUrl: '/unity/kingCountry/build/build.wasm'
    }
  }
];
