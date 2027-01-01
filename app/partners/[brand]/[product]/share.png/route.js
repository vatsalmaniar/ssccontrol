import { ImageResponse } from 'next/og';
import { getBrand } from '@/data/brands';
import { PRODUCT_PAGES, getProductPage } from '@/data/products';

// Share image for the category pages. Part number pages use their brand's image instead: one image for
// each of them would add hundreds of megabytes to every deployment.
const size = { width: 1200, height: 630 };

export const dynamic = 'force-static';
// All slugs are known at build time; any other path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(PRODUCT_PAGES).map((p) => ({ brand: p.brandSlug, product: p.slug }));
}

export async function GET(_request, props) {
  const params = await props.params;
  const product = getProductPage(params.brand, params.product);
  const b = getBrand(params.brand);
  const brandName = b?.name || 'SSC Control';
  const category = product?.category || 'Industrial Products';
  const accent = b?.accent || '#4d9be6';
  const series = product?.series?.map((s) => s.name).join(' · ') || '';
  const seriesShort = series.length > 80 ? series.slice(0, 77) + '…' : series;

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
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', width: 120, height: 10, background: accent, borderRadius: 6 }} />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 4,
              color: 'rgba(255,255,255,0.7)',
              textTransform: 'uppercase',
              marginBottom: 18,
            }}
          >
            {b?.supplyOnly ? brandName : `${brandName} · Authorised Partner`}
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, color: '#fff', lineHeight: 1.08 }}>{category}</div>
          {seriesShort ? (
            <div style={{ fontSize: 32, color: '#9ec4f0', marginTop: 18 }}>{seriesShort}</div>
          ) : null}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: '#fff' }}>SSC Control Pvt Ltd</div>
          <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.65)' }}>{b?.supplyOnly ? 'Ahmedabad and Vadodara, Gujarat' : 'Genuine · Warranty · Ahmedabad, Gujarat'}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
