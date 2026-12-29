import Link from '@/components/SiteLink';
import { ALL_AWARDS } from '@/data/awards';
import { brands } from '@/data/brands';

// Home "Awards & Recognition": the latest year's awards as feature tiles (the
// first with the ceremony photo + story link), earlier years on a busbar-style
// timeline (junction dot per year). Server component; styles .aws-* in home.css.

const STORY = {
  mitsubishi: {
    href: '/insights/mitsubishi-electric-highest-sales-fy25-channel-meet-2026',
    img: '/insights/mitsubishi-channel-meet-2026/award-ceremony.jpg',
    alt: 'SSC Control receiving the All India Highest Sales FY25 award at the Mitsubishi Electric Annual Channel Meet 2026',
  },
};

const Logo = ({ slug, brand, className }) => {
  const src = brands[slug]?.logo;
  return src ? <img className={className} src={src} alt={brand} loading="lazy" decoding="async" /> : <span className={className}>{brand}</span>;
};

export default function AwardsShowcase() {
  const latestYear = ALL_AWARDS[0]?.year;
  const latest = ALL_AWARDS.filter((a) => a.year === latestYear);
  const earlier = ALL_AWARDS.filter((a) => a.year !== latestYear);
  const years = [...new Set(earlier.map((a) => a.year))];
  const [hero, ...rest] = latest;
  const story = STORY[hero?.slug];

  return (
    <div className="aws">
      {/* latest year */}
      <div className="aws-feature">
        {hero && (
          <article className="aws-tile aws-tile-hero">
            {story && (
              <div className="aws-photo">
                <img src={story.img} alt={story.alt} loading="lazy" decoding="async" />
              </div>
            )}
            <div className="aws-body">
              <Logo slug={hero.slug} brand={hero.brand} className="aws-logo" />
              <div className="aws-year">{hero.year}</div>
              <h3 className="aws-title">{hero.title}</h3>
              <div className="aws-brand">{hero.brand}</div>
              {story && (
                <Link href={story.href} className="ui-link aws-story">
                  Read the story
                </Link>
              )}
            </div>
          </article>
        )}
        <div className="aws-side">
          {rest.map((a) => (
            <article className="aws-tile" key={`${a.slug}-${a.title}`}>
              <Logo slug={a.slug} brand={a.brand} className="aws-logo" />
              <div className="aws-year">{a.year}</div>
              <h3 className="aws-title">{a.title}</h3>
              <div className="aws-brand">{a.brand}</div>
            </article>
          ))}
        </div>
      </div>

      {/* earlier years on a busbar timeline */}
      {years.length > 0 && (
        <div className="aws-earlier">
          <div className="aws-earlier-label">Earlier recognition</div>
          <ol className="aws-line" style={{ '--cols': years.length }}>
            {years.map((y) => (
              <li className="aws-year-col" key={y}>
                <div className="aws-node">
                  <span className="aws-dot" aria-hidden="true" />
                  <span className="aws-node-year">{y}</span>
                </div>
                <ul className="aws-list">
                  {earlier
                    .filter((a) => a.year === y)
                    .map((a, i) => (
                      <li className="aws-item" key={`${a.slug}-${a.title}-${i}`}>
                        <span className="aws-item-title">{a.title}</span>
                        <Logo slug={a.slug} brand={a.brand} className="aws-item-logo" />
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
