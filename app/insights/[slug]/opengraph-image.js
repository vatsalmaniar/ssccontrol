import fs from 'fs';
import path from 'path';
import { ImageResponse } from 'next/og';
import { getAllPosts } from '@/lib/insights';

// Branded share card for every post (LinkedIn, WhatsApp, X, search results).
// Built at deploy time from the post's own title, category and byline, so a
// new post needs no image work to share well.
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'SSC Control Insights';
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

// The site's own typeface, read at build time (the card is a static file).
const FONT_DIR = path.join(process.cwd(), 'node_modules', 'geist', 'dist', 'fonts', 'geist-sans');
const font = (file, weight) => ({ name: 'Geist', data: fs.readFileSync(path.join(FONT_DIR, file)), weight, style: 'normal' });

export default async function Image({ params }) {
  const { slug } = await params;
  const post = getAllPosts().find((p) => p.slug === slug);
  const title = post?.title || 'SSC Control Insights';
  const byline = post
    ? [post.author, post.reviewedBy && `reviewed by ${post.reviewedBy}`].filter(Boolean).join(', ')
    : '';
  const titleSize = title.length > 80 ? 54 : title.length > 55 ? 62 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0a1f44 0%, #00489c 100%)',
          padding: '64px 80px',
          fontFamily: 'Geist',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', width: 96, height: 8, background: '#4d9be6', borderRadius: 6 }} />
          <div style={{ display: 'flex', marginLeft: 24, fontSize: 26, letterSpacing: 4, color: 'rgba(255,255,255,0.75)', textTransform: 'uppercase' }}>
            {post?.category || 'Insights'}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: titleSize, fontWeight: 600, color: '#fff', lineHeight: 1.1, letterSpacing: -1.5 }}>{title}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 600, color: '#fff' }}>SSC Control Pvt Ltd</div>
          <div style={{ display: 'flex', fontSize: 24, color: 'rgba(255,255,255,0.7)' }}>{byline || 'ssccontrol.com/insights'}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [font('Geist-Regular.ttf', 400), font('Geist-SemiBold.ttf', 600)] },
  );
}
