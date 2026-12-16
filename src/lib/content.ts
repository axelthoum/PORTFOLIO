import { getCollection, getEntry } from 'astro:content';

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function getProfile() {
  const entry = await getEntry('profile', 'main');
  if (!entry) throw new Error('src/data/profile.yaml must contain a `main` entry.');
  return entry.data;
}

export const getWork = async () => (await getCollection('work')).sort(byOrder);
export const getExperience = async () => (await getCollection('experience')).sort(byOrder);
export const getSkills = async () => (await getCollection('skills')).sort(byOrder);
export const getCredentials = async () => (await getCollection('credentials')).sort(byOrder);
export const getEducation = async () => (await getCollection('education')).sort(byOrder);

/** "Axel Thoumyre" -> "AT" */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
