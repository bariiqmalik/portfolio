import { ArrowUpRight, Instagram } from 'lucide-react';
import { fetchInstagramPhotos } from '@/lib/instagram';
import { PROFILE } from '@/lib/data/portfolio';
import styles from './InstagramGallery.module.scss';

export default async function InstagramGallery() {
  const photos = await fetchInstagramPhotos(2);
  if (photos.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="instagram-heading">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <span id="instagram-heading" className={styles.label}>
            <Instagram size={13} strokeWidth={1.7} aria-hidden="true" />
            Selected Photos · @12.26bm
          </span>
          <a
            href={PROFILE.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.profileLink}
          >
            View Instagram <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.grid}>
          {photos.map((post) => (
            <a
              key={post.id}
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <div className={styles.frame}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.media_url}
                  alt={post.caption ? post.caption.slice(0, 120) : 'Photo from @12.26bm on Instagram'}
                  className={styles.img}
                  loading="lazy"
                />
              </div>
              {post.caption && (
                <p className={styles.caption}>
                  {post.caption.length > 96 ? `${post.caption.slice(0, 96)}…` : post.caption}
                </p>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
