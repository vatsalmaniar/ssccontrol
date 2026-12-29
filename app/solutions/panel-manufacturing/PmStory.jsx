import Link from '@/components/SiteLink';

const STORY = '/insights/three-layer-tube-extrusion-line-automation';

// Real project as proof, linked to the full story in Insights.
export default function PmStory({ builders = false }) {
  return (
    <section className="sol-section">
      <div className="sol-wrap pm-group">
        <figure className="pm-team">
          <img src={`${STORY}/inside-panels.jpg`} alt="Two open control panels from the project, one with rows of variable frequency drives and one with a PLC, relays and terminals" loading="lazy" decoding="async" />
        </figure>
        <div>
          <div className="sec-label">Project Story</div>
          <h2 className="sec-title">Panels at work on a tube extrusion line</h2>
          <p className="sec-body">
            Four PLCs, 10 drives, a servo winder and SCADA, working as one system. See how the
            control system was designed, what went wrong during commissioning and how it was solved.
          </p>
          <Link href={STORY} className="sol-link">Read the project story →</Link>
        </div>
      </div>
      {builders && (
        <p className="pm-note">
          Do you build panels yourself? <Link href="/solutions/panel-builders" className="pm-note-link">See how we support panel builders with components and engineering</Link>
        </p>
      )}
    </section>
  );
}
