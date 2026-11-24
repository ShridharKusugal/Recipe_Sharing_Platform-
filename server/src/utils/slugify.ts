import slugifyLib from 'slugify';

export const createSlug = (title: string): string => {
  const base = slugifyLib(title, {
    lower: true,
    strict: true,
    trim: true,
  });
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `${base}-${randomSuffix}`;
};
