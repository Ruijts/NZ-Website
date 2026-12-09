// De laatste posts van Instagram, zoals `scripts/instagram.mjs` ze heeft opgehaald.
// De gegevens staan in src/data/instagram.json, de foto's in src/assets/instagram/.
import data from '../data/instagram.json';
import { site } from '../data/site';

export interface Post {
  id: string;
  /** foto, video (ook reels) of een post met meerdere foto's */
  type: 'image' | 'video' | 'album';
  caption: string;
  /** moment van plaatsen, ISO-notatie */
  date: string;
  /** adres van de post op Instagram */
  url: string;
  image: ImageMetadata;
}

type Stored = Omit<Post, 'image'> & { image: string };

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/instagram/*.{jpg,jpeg,png,webp}', { eager: true });

// Een post zonder foto in de map (bijvoorbeeld half opgehaald) wordt overgeslagen.
const posts: Post[] = (data.posts as Stored[]).flatMap((post) => {
  const image = files[`../assets/instagram/${post.image}`]?.default;
  return image ? [{ ...post, image }] : [];
});

export const instagram = {
  username: data.username,
  profile: site.social.instagram,
  posts,
};

const dateFormat = new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Amsterdam' });

/** "9 december 2026" */
export function postDate(post: Post): string {
  return dateFormat.format(new Date(post.date));
}

export const typeLabel: Record<Post['type'], string> = { image: 'Foto', video: 'Video', album: "Meerdere foto's" };
