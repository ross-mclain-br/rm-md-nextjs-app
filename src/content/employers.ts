import type { StaticImageData } from 'next/image';
import rabbit from '@/images/logos/rabbit-icon.png';
import tyler from '@/images/logos/tyler-icon.png';
import usm from '@/images/logos/usm-icon.png';
import wedgewood from '@/images/logos/wedgewood-icon.svg';

export interface Employer {
  name: string;
  logo: StaticImageData;
  /** The logo fills its tile, with no white margin. */
  fullBleed?: boolean;
}

export const employers = {
  wedgewood: { name: 'Wedgewood', logo: wedgewood },
  tyler: { name: 'Tyler Technologies', logo: tyler },
  blueRabbit: { name: 'Blue Rabbit Veterinary', logo: rabbit },
  usm: { name: 'University of Southern Maine', logo: usm, fullBleed: true }
} satisfies Record<string, Employer>;
