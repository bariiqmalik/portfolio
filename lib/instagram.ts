export interface InstagramPhotoPost {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url: string;
  permalink: string;
  timestamp: string;
}

/**
 * Fetches latest IMAGE / CAROUSEL_ALBUM posts from a Professional Instagram account
 * via the Meta Instagram Graph API. Filters out VIDEO / Reels.
 *
 * Requires INSTAGRAM_ACCESS_TOKEN in .env.local / Vercel Environment Variables.
 */
export async function fetchInstagramPhotos(limit = 2): Promise<InstagramPhotoPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return [];

  try {
    const url =
      `https://graph.instagram.com/me/media` +
      `?fields=id,caption,media_type,media_url,permalink,timestamp` +
      `&limit=12&access_token=${encodeURIComponent(token)}`;

    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return [];

    const json = (await res.json()) as { data?: InstagramPhotoPost[] };
    if (!Array.isArray(json.data)) return [];

    return json.data
      .filter((post) => post.media_type === 'IMAGE' || post.media_type === 'CAROUSEL_ALBUM')
      .filter((post) => Boolean(post.media_url))
      .slice(0, limit);
  } catch {
    return [];
  }
}
