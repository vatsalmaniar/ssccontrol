import Link from '@/components/SiteLink';
import { ALL_AWARDS } from '@/data/awards';
import { brands } from '@/data/brands';

// Home "Awards & Recognition": the latest year's awards as feature tiles (the
// first with the ceremony photo + story link), earlier years grouped by brand, with
// repeat wins shown as one row with year chips. Server component; styles .aws-* in home.css.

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

// The same award won in several years becomes one row with a chip per year.
// "All-India" is kept on the chip so every year stays exactly as awarded.
const BASE = (t) => t.replace(/^All-India\s+/i, '');

function groupByBrand(list) {
  const map = new Map();
  for (const a of list) {
    if (!map.has(a.slug)) map.set(a.slug, { slug: a.slug, brand: a.brand, rows: new Map() });
    const rows = map.get(a.slug).rows;
    const key = BASE(a.title);
    if (!rows.has(key)) rows.set(key, []);
    rows.get(key).push(a);
  }
  return [...map.values()]
    .map((g) => ({
      ...g,
      rows: [...g.rows.entries()].map(([title, items]) => ({
        title,
        items: [...items].sort((x, y) => Number(x.year) - Number(y.year)),
      })),
    }))
    .map((g) => ({ ...g, count: g.rows.reduce((n, r) => n + r.items.length, 0) }))
    .sort((a, b) => b.count - a.count);
}

const running = (items) =>
  items.length >= 3 && items.every((a, i) => i === 0 || Number(a.year) === Number(items[i - 1].year) + 1);

const yearSpan = (g) => {
  const ys = g.rows.flatMap((r) => r.items.map((a) => Number(a.year)));
  const lo = Math.min(...ys), hi = Math.max(...ys);
  return lo === hi ? `${lo}` : `${lo} to ${hi}`;
};

function BrandCard({ group, lead }) {
  const streaks = lead ? group.rows.filter((r) => r.items.length > 1) : [];
  const singles = lead ? group.rows.filter((r) => r.items.length === 1) : group.rows;
  return (
    <article className={`aws-bcard${lead ? ' aws-bcard-lead' : ''}`}>
      <Logo slug={group.slug} brand={group.brand} className="aws-blogo" />
      {streaks.map((r) => (
        <div className="aws-streak" key={r.title}>
          <h3 className="aws-streak-title">
            {r.title}
            {running(r.items) && <span className="aws-streak-note"> · {r.items.length} years running</span>}
          </h3>
          <ul className="aws-chips">
            {r.items.map((a) => (
              <li key={a.year}>
                {a.year}
                {/^All-India/i.test(a.title) && <span className="aws-chip-sub"> · All-India</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <ul className="aws-rows">
        {singles.flatMap((r) =>
          r.items.map((a) => (
            <li className="aws-row" key={`${a.title}-${a.year}`}>
              <span className="aws-row-title">{a.title}</span>
              <span className="aws-row-year">{a.year}</span>
            </li>
          )),
        )}
      </ul>
      {lead && (
        <div className="aws-bfoot">
          {group.count} awards from {group.brand}, {yearSpan(group)}
        </div>
      )}
    </article>
  );
}

export default function AwardsShowcase() {
  const latestYear = ALL_AWARDS[0]?.year;
  const latest = ALL_AWARDS.filter((a) => a.year === latestYear);
  const earlier = ALL_AWARDS.filter((a) => a.year !== latestYear);
  const groups = groupByBrand(earlier);
  const [lead, ...others] = groups;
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

      {/* earlier years, grouped by brand */}
      {groups.length > 0 && (
        <div className="aws-earlier">
          <div className="aws-earlier-label">Earlier recognition</div>
          <div className={`aws-brands${others.length ? '' : ' aws-brands-one'}`}>
            <BrandCard group={lead} lead />
            {others.length > 0 && (
              <div className="aws-brand-stack">
                {others.map((g) => <BrandCard key={g.slug} group={g} />)}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
