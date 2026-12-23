import Image from 'next/image';
import type { Employer } from '@/content/employers';

export const EmployerLogo = ({ employer }: { employer: Employer }) => (
  <span className={`logo-tile ${employer.fullBleed ? 'logo-tile-full' : ''}`}>
    <Image src={employer.logo} alt={`${employer.name} logo`} sizes="62px" />
  </span>
);
