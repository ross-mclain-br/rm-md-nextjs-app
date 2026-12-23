import { expect, it } from 'vitest';
import { projects } from './projects';
import { portfolioTools, techStackRows } from './tools';

it('has an icon or a letter for every tool', () => {
  for (const tool of [...techStackRows.flat(), ...portfolioTools]) {
    expect(tool.path ?? tool.letter, tool.name).toBeTruthy();
  }
});

it('only offers portfolio filters that match a project', () => {
  for (const { name } of portfolioTools) {
    expect(
      projects.some(project => project.tools.includes(name)),
      name
    ).toBe(true);
  }
});
