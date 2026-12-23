import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import type { StaticImageData } from 'next/image';
import { afterEach, vi } from 'vitest';

afterEach(cleanup);

// Vite gives image imports as plain addresses, without the sizes next/image needs.
vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: StaticImageData | string; alt: string }) => (
    <img src={typeof src === 'string' ? src : src.src} alt={alt} />
  )
}));
