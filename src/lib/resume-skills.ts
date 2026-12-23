import { resumeRoles } from '@/content/resume';

const jobs = resumeRoles.filter(role => !role.education);

export const jobsUsing = (skill: string) => jobs.filter(job => job.skills.includes(skill)).length;

export const describeSkill = (skill: string | null) => {
  if (!skill) return 'Pick one to see which jobs used it.';
  const count = jobsUsing(skill);
  return count > 0
    ? `${skill} in ${count} of ${jobs.length} jobs.`
    : `I use ${skill} in my own projects and client sites.`;
};
