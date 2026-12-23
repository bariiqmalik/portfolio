import { ArrowUpRight } from 'lucide-react';
import { fetchNewGitHubRepos } from '@/lib/github';
import styles from './GitHubReposFeed.module.scss';

export default async function GitHubReposFeed() {
  const repos = await fetchNewGitHubRepos('bariiqmalik');
  if (repos.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="live-repos-heading">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <span id="live-repos-heading" className={styles.label}>
            Live from GitHub · Auto-synced
          </span>
          <p className={styles.note}>
            New public repositories pushed to github.com/bariiqmalik appear here automatically.
          </p>
        </div>

        <ul className={styles.list}>
          {repos.map((repo) => {
            const updated = new Date(repo.pushed_at).toLocaleDateString('en-US', {
              month: 'short',
              year: 'numeric',
            });
            return (
              <li key={repo.id} className={styles.row}>
                <div className={styles.main}>
                  <h3 className={styles.name}>{repo.name.replace(/[-_]/g, ' ')}</h3>
                  <p className={styles.desc}>
                    {repo.description || 'Public repository on GitHub.'}
                  </p>
                </div>

                <div className={styles.meta}>
                  {repo.language && <span>{repo.language}</span>}
                  <span>{updated}</span>
                </div>

                <div className={styles.links}>
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.liveLink}
                    >
                      Live <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.repoLink}
                  >
                    GitHub <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
