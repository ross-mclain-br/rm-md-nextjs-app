'use client';

import { Unity, useUnityContext } from 'react-unity-webgl';
import styles from './game.module.css';
import type { Game } from '@/content/games';

export const GamePlayer = ({ game }: { game: Game }) => {
  const { unityProvider, loadingProgression, isLoaded, initialisationError } = useUnityContext(game.build);

  return (
    <div className={styles.frame}>
      <Unity
        unityProvider={unityProvider}
        style={{ width: '100%', height: '100%', visibility: isLoaded ? 'visible' : 'hidden' }}
      />
      {isLoaded ? null : (
        <div className={styles.status} role="status">
          {initialisationError ? (
            <p>The game couldn’t start in this browser. A desktop browser works best.</p>
          ) : (
            <>
              <p>Loading the game. It’s a big download, so this can take a minute.</p>
              <progress value={loadingProgression} max={1} aria-label="Loading progress" />
            </>
          )}
        </div>
      )}
    </div>
  );
};
