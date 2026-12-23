import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GamePlayer } from './game-player';
import styles from './game.module.css';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Sky } from '@/components/sky';
import { games } from '@/content/games';

export const dynamicParams = false;

export const generateStaticParams = () => games.map(({ slug }) => ({ slug }));

const findGame = async (params: PageProps<'/labs/[slug]'>['params']) => {
  const { slug } = await params;
  return games.find(game => game.slug === slug) ?? notFound();
};

export const generateMetadata = async ({ params }: PageProps<'/labs/[slug]'>): Promise<Metadata> => {
  const game = await findGame(params);
  return {
    title: game.title,
    description: game.description,
    alternates: { canonical: `/labs/${game.slug}` }
  };
};

const GamePage = async ({ params }: PageProps<'/labs/[slug]'>) => {
  const game = await findGame(params);

  return (
    <div className={`page page-inner ${styles.page}`}>
      <Sky />
      <SiteHeader />
      <main className="wrap flex flex-col gap-3 pt-2.5 pb-11">
        <h1 className="page-title pixel pixel-edge">{game.title}</h1>
        <p className="max-w-[44em] text-pretty text-muted">{game.description}</p>
        <GamePlayer game={game} />
        <p>
          <Link className="text-button" href="/portfolio#games">
            Back to the games
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
};

export default GamePage;
