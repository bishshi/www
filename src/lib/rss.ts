import { getSiteCopy, type LocaleCode, type PostCard } from "../data/site";

export async function getRecentPosts(locale: LocaleCode): Promise<PostCard[]> {
  // Placeholder data until the RSS source is ready.
  // Later we can swap this for a real RSS fetch and parser.
  return getSiteCopy(locale).samplePosts;
}
