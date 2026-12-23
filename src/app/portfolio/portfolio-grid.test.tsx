import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { PortfolioGrid } from './portfolio-grid';
import { projects } from '@/content/projects';
import { portfolioTools } from '@/content/tools';

const renderGrid = () => render(<PortfolioGrid projects={projects} tools={portfolioTools} />);
const cardFor = (title: string) => screen.getByRole('heading', { name: title }).closest('article')!;

describe('PortfolioGrid', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('filters by tool, hides empty sections and clears', () => {
    renderGrid();
    fireEvent.click(screen.getByRole('button', { name: 'Unity' }));

    expect(screen.getByText(`3 of ${projects.length} projects use Unity`)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Mac apps' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'King and Country' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Show everything' }));
    expect(screen.getByRole('heading', { name: 'Mull' })).toBeInTheDocument();
  });

  it('opens and closes a case study', () => {
    renderGrid();
    const card = within(cardFor('Freetyme'));
    expect(card.getByText('Context')).not.toBeVisible();

    fireEvent.click(card.getByRole('button', { name: 'Case study' }));
    expect(card.getByText('Context')).toBeVisible();

    fireEvent.click(card.getByRole('button', { name: 'Hide case study' }));
    expect(card.getByText('Context')).not.toBeVisible();
  });

  it('opens the case study that the address points to', () => {
    window.location.hash = '#mull';
    renderGrid();
    expect(within(cardFor('Mull')).getByText('What it does')).toBeVisible();
    expect(within(cardFor('Freetyme')).getByText('Context')).not.toBeVisible();
  });
});
