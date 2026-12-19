/**
 * The people behind Lumacut. Each guide names one of them as its author; the two
 * names are never shown side by side.
 */
export interface Author {
  name: string;
  initials: string;
  /** Plain facts only: what this person does on the site. */
  bio: string;
  /** Full profile URL. Without it the name shows with no link. */
  linkedin?: string;
}

export const AUTHORS = {
  ehtisham: {
    name: 'Mohammad Ehtisham',
    initials: 'ME',
    bio: 'Full stack developer and BSIT graduate of PUCIT. Works on the guides, the size and format pages, and the running of the site.',
    linkedin: 'https://www.linkedin.com/in/mohammad-ehtisham-114477206/',
  },
  shifa: {
    name: 'Shifa Fatima',
    initials: 'SF',
    bio: 'Developer who built the first version of the toolkit in August 2026. Works on the image tools, including the background remover and crop tool.',
    linkedin: 'https://www.linkedin.com/in/shifa-fatimaa/',
  },
} satisfies Record<string, Author>;

export type AuthorId = keyof typeof AUTHORS;

export const authorOf = (id: AuthorId): Author => AUTHORS[id];
