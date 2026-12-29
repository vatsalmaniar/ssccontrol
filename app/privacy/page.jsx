import CookieChoice from '@/components/CookieChoice';
import { withOg } from '@/lib/og';
import './privacy.css';
import CadBackdrop from '@/components/CadBackdrop';

export const metadata = withOg({
  title: 'Privacy Policy',
  alternates: { canonical: '/privacy' },
  description: 'How SSC Control Pvt Ltd collects, uses, and protects your information.',
});

export default function PrivacyPage() {
  return (
    <main className="page-privacy">
      <div className="page-hero">
        <CadBackdrop variant="grid" align="right" />
        <div className="page-hero-inner">
          <div className="hero-tag">Legal</div>
          <h1>Privacy Policy</h1>
          <p className="hero-updated">Last updated: December 2026</p>
        </div>
      </div>

      <div className="privacy-content">

        <section>
          <h2>1. Introduction</h2>
          <p>
            SSC Control Pvt Ltd (&ldquo;SSC Control&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or
            &ldquo;us&rdquo;) is a company incorporated in India with its registered office at
            E-12, Siddhivinayak Tower, S.G. Highway, Makarba, Ahmedabad, Gujarat 380051. We operate
            the website <strong>ssccontrol.com</strong> (the &ldquo;Site&rdquo;).
          </p>
          <p>
            This Privacy Policy explains what personal information we collect when you visit our
            Site or use our contact form, how we use that information, and your rights in relation
            to it. By using the Site you agree to the practices described below.
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>

          <h3>2.1 Information You Provide</h3>
          <p>
            When you submit our contact or enquiry form, we collect the details you enter,
            which may include:
          </p>
          <ul>
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company / organisation name</li>
            <li>Your message or product requirement</li>
          </ul>
          <p>Providing this information is entirely voluntary; we only process it because you have
          chosen to send it to us.</p>

          <h3>2.2 Technical &amp; Usage Data</h3>
          <p>
            When you browse the Site, our hosting and security infrastructure may automatically
            record standard technical information such as your IP address, browser type and
            version, referring URL, pages visited, and approximate geographic location derived
            from your IP address. This data is collected in aggregate and is not linked to the
            form data you submit unless we are investigating a security concern.
          </p>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect for the following purposes:</p>
          <ul>
            <li>
              <strong>Responding to enquiries:</strong> to contact you in reply to a form
              submission or request for a product quotation.
            </li>
            <li>
              <strong>Providing quotes and commercial information:</strong> to prepare and send
              proposals relevant to your stated requirement.
            </li>
            <li>
              <strong>Improving the Site:</strong> to understand how visitors use the Site and
              to fix technical issues or improve usability.
            </li>
            <li>
              <strong>Security &amp; fraud prevention:</strong> to detect and prevent spam,
              abuse, and other malicious activity.
            </li>
            <li>
              <strong>Legal obligations:</strong> to comply with any applicable law, regulation,
              or court order.
            </li>
          </ul>
          <p>
            We do not use your personal information for automated decision-making or profiling.
          </p>
        </section>

        <section>
          <h2>4. Sharing &amp; Third Parties</h2>
          <p>
            We do not sell, rent, or trade your personal information. We share it only with the
            third-party services listed below, solely to the extent necessary to operate the Site:
          </p>
          <ul>
            <li>
              <strong>Web3Forms</strong>, our contact form submissions are delivered to our
              inbox via Web3Forms (web3forms.com). Submitted data is transmitted to their servers
              for routing and then forwarded to us. Please refer to the Web3Forms Privacy Policy
              for details of their data handling.
            </li>
            <li>
              <strong>Cloudflare Turnstile</strong>, we use Cloudflare&rsquo;s Turnstile widget
              to protect our contact form against automated bots. Cloudflare may collect
              challenge-interaction signals (e.g., browser characteristics, IP address) to
              perform this verification. Please refer to Cloudflare&rsquo;s Privacy Policy for
              details.
            </li>
            <li>
              <strong>Google Maps</strong>, our Site embeds Google Maps to display our office
              location. Google may collect data about your interaction with the map in accordance
              with Google&rsquo;s Privacy Policy.
            </li>
            <li>
              <strong>Google Analytics</strong>, we use Google Analytics to understand Site
              traffic, unless you decline its cookies. Google processes this data in accordance
              with Google&rsquo;s Privacy Policy.
            </li>
          </ul>
          <p>
            Beyond the above, we may disclose personal information if required to do so by law or
            if we believe in good faith that such disclosure is necessary to protect our rights,
            comply with a judicial proceeding, court order, or legal process.
          </p>
        </section>

        <section>
          <h2>5. Cookies &amp; Analytics</h2>
          <p>
            The Site uses cookies and similar technologies. Cookies are small text files stored
            on your device. We use them for the following purposes:
          </p>
          <ul>
            <li>
              <strong>Strictly necessary:</strong> session cookies required for the Site to
              function correctly (e.g., security tokens for the contact form).
            </li>
            <li>
              <strong>Analytics:</strong> Google Analytics cookies that help us understand how
              the Site is used (pages visited, time on site, and clicks on enquiry, phone, email
              and WhatsApp links, and products opened from the search). We do not send your name, phone number, email address or
              message to Google Analytics. These cookies are on unless you decline them in the
              cookie notice. If your browser&rsquo;s time zone is in Europe or the United
              Kingdom, they stay off until you accept. From 1 May 2027, when the consent rules of
              India&rsquo;s Digital Personal Data Protection Act are due to apply, they stay off
              for every visitor until accepted.
            </li>
            <li>
              <strong>Third-party embeds:</strong> Cloudflare and Google Maps may set their own
              cookies when you interact with those elements.
            </li>
          </ul>
          <p>
            <CookieChoice />
          </p>
          <p>
            You can also control cookies through your browser settings. Disabling cookies may affect
            certain Site features such as the contact form.
          </p>
        </section>

        <section>
          <h2>6. Data Retention &amp; Security</h2>
          <p>
            We retain your contact-form submissions for as long as is necessary to respond to
            your enquiry and for a reasonable period thereafter for follow-up correspondence and
            record-keeping, typically no longer than three years unless a longer period is
            required by law or ongoing commercial engagement.
          </p>
          <p>
            We implement reasonable technical and organisational safeguards, including HTTPS
            encryption in transit and access controls on our systems, to protect your personal
            information against unauthorised access, disclosure, or loss. However, no method of
            transmission over the internet is completely secure, and we cannot guarantee absolute
            security.
          </p>
        </section>

        <section>
          <h2>7. Your Rights</h2>
          <p>
            You have the right to request access to the personal information we hold about you,
            to request correction of inaccurate data, or to request deletion of your data where
            we no longer have a legitimate need to retain it. To exercise any of these rights,
            please contact us at{' '}
            <a href="mailto:sales@ssccontrol.com">sales@ssccontrol.com</a>. We will respond
            within a reasonable period and at no charge.
          </p>
          <p>
            Note that certain legal or operational obligations may require us to retain some
            data even after a deletion request.
          </p>
        </section>

        <section>
          <h2>8. Children&rsquo;s Privacy</h2>
          <p>
            Our Site is directed at business professionals and is not intended for use by
            children under the age of 18. We do not knowingly collect personal information from
            minors. If you believe a minor has submitted information through our Site, please
            contact us and we will delete it promptly.
          </p>
        </section>

        <section>
          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our
            practices or applicable law. The &ldquo;Last updated&rdquo; date at the top of this
            page will be revised accordingly. We encourage you to review this page periodically.
            Continued use of the Site after changes are posted constitutes your acceptance of
            the revised policy.
          </p>
        </section>

        <section>
          <h2>10. Contact Us</h2>
          <p>
            If you have questions or concerns about this Privacy Policy or the way we handle
            your personal information, please reach out to us:
          </p>
          <ul>
            <li>
              <strong>Email:</strong>{' '}
              <a href="mailto:sales@ssccontrol.com">sales@ssccontrol.com</a>
            </li>
            <li>
              <strong>Address:</strong> SSC Control Pvt Ltd, E-12, Siddhivinayak Tower,
              S.G. Highway, Makarba, Ahmedabad, Gujarat 380051, India
            </li>
          </ul>
          <p>
            This Privacy Policy is governed by the laws of India. Any disputes arising in
            connection with this policy shall be subject to the exclusive jurisdiction of the
            courts at Ahmedabad, Gujarat.
          </p>
        </section>

      </div>
    </main>
  );
}
