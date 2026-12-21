import { LegalLayout } from "../components/LegalLayout";

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

const linkClass =
  "font-mono text-ink underline decoration-white/20 underline-offset-4 transition-colors duration-150 ease-editorial hover:decoration-white";

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated="December 21, 2026"
      effectiveDate="December 21, 2026"
      onNavigate={onNavigate}
      switcher={{
        label: "Also read: Terms of Service",
        href: "/terms",
        direction: "next",
      }}
    >
      <p>
        This Privacy Policy describes how <strong className="font-medium text-ink">Subpane</strong>{" "}
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) collects, uses, stores, and
        protects personal data when you visit{" "}
        <a href="https://subpane.com" className={linkClass}>
          https://subpane.com
        </a>{" "}
        or authenticate through <strong className="font-medium text-ink">Subpane SSO</strong> at{" "}
        <a href="https://sso.subpane.com" className={linkClass}>
          https://sso.subpane.com
        </a>{" "}
        (collectively, the &ldquo;Services&rdquo;).
      </p>
      <p>
        Subpane is an independent software studio based in Estonia. Individual products operated by
        Subpane—including <strong className="font-medium text-ink">onbree</strong> (
        <a
          href="https://onbree.com"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          onbree.com
        </a>
        ), <strong className="font-medium text-ink">slashbill</strong> (
        <span className="font-mono text-ink">slashbill.co</span>), and{" "}
        <strong className="font-medium text-ink">paypane</strong>—may maintain separate,
        product-specific privacy policies that govern data processed inside those products.
      </p>

      <h2>1. Data Controller &amp; Contact Information</h2>
      <p>
        For the purposes of the EU General Data Protection Regulation (GDPR) and applicable Estonian
        data protection law, the data controller is:
      </p>
      <ul>
        <li>
          <strong className="font-medium text-ink">Controller:</strong> Subpane
        </li>
        <li>
          <strong className="font-medium text-ink">Location:</strong> Estonia, European Union
        </li>
        <li>
          <strong className="font-medium text-ink">Privacy &amp; Legal Inquiries:</strong>{" "}
          <a href="mailto:legal@subpane.com" className={linkClass}>
            legal@subpane.com
          </a>
        </li>
        <li>
          <strong className="font-medium text-ink">Security Inquiries:</strong>{" "}
          <a href="mailto:security@subpane.com" className={linkClass}>
            security@subpane.com
          </a>
        </li>
        <li>
          <strong className="font-medium text-ink">General Contact:</strong>{" "}
          <a href="mailto:hello@subpane.com" className={linkClass}>
            hello@subpane.com
          </a>
        </li>
      </ul>

      <h2>2. Information We Collect</h2>

      <h3>A. Studio Website (subpane.com)</h3>
      <p>
        When you browse <span className="font-mono text-ink">subpane.com</span>, we collect the
        minimum information needed to operate the site:
      </p>
      <ul>
        <li>
          <strong className="font-medium text-ink">Aggregate, privacy-first analytics:</strong> We
          use <strong className="font-medium text-ink">Cloudflare Web Analytics</strong> to
          understand pageviews, referrers, browser types, and country-level traffic. Cloudflare Web
          Analytics does <strong className="font-medium text-ink">not</strong> use cookies, does{" "}
          <strong className="font-medium text-ink">not</strong> fingerprint devices, and does{" "}
          <strong className="font-medium text-ink">not</strong> store personal data that identifies
          you.
        </li>
        <li>
          <strong className="font-medium text-ink">Local browser storage:</strong> If you toggle a
          UI preference (such as light/dark mode), that setting is saved only in your browser&rsquo;s{" "}
          <code className="font-mono text-[0.9em] text-ink">localStorage</code> and is never
          transmitted to our servers.
        </li>
        <li>
          <strong className="font-medium text-ink">Direct communications:</strong> If you email us (
          <a href="mailto:hello@subpane.com" className={linkClass}>
            hello@subpane.com
          </a>
          ,{" "}
          <a href="mailto:security@subpane.com" className={linkClass}>
            security@subpane.com
          </a>
          , or{" "}
          <a href="mailto:legal@subpane.com" className={linkClass}>
            legal@subpane.com
          </a>
          ), we collect your email address, display name, and message contents solely to read and
          reply to your inquiry.
        </li>
      </ul>

      <h3>B. Subpane SSO (sso.subpane.com)</h3>
      <p>
        When you register for, sign in to, or manage a Subpane account via{" "}
        <span className="font-mono text-ink">sso.subpane.com</span> (powered by self-hosted
        Keycloak), we collect and process:
      </p>
      <ul>
        <li>
          <strong className="font-medium text-ink">Account identity data:</strong> Your email
          address, username (if provided), first and last name / display name (optional), and email
          verification status.
        </li>
        <li>
          <strong className="font-medium text-ink">Authentication credentials:</strong> Salted and
          hashed passwords (we never store plaintext passwords), WebAuthn / Passkey public keys and
          credential identifiers, and TOTP two-factor authentication (2FA) secrets if enabled.
        </li>
        <li>
          <strong className="font-medium text-ink">Third-party OAuth / Social login data:</strong>{" "}
          If you choose to sign in using an external identity provider (such as{" "}
          <strong className="font-medium text-ink">Google</strong> or{" "}
          <strong className="font-medium text-ink">GitHub</strong>), we receive only basic identity
          attributes permitted by the scopes you approve—typically your unique provider user ID,
          primary email address, email verification status, and display name (and profile picture
          URL, if provided).
        </li>
        <li>
          <strong className="font-medium text-ink">Session &amp; security logs:</strong> Essential
          session identifiers, IP address, user-agent (browser and OS), login timestamps, and
          authentication event logs (e.g., sign-in success/failure, password reset requests) to
          protect accounts against unauthorized access and abuse.
        </li>
      </ul>

      <h2>3. Google OAuth &amp; Limited Use Disclosure</h2>
      <p>
        If you sign in to <strong className="font-medium text-ink">Subpane SSO</strong> using{" "}
        <strong className="font-medium text-ink">Sign in with Google</strong>, our access is
        strictly limited to basic authentication scopes (
        <code className="font-mono text-[0.9em] text-ink">openid</code>,{" "}
        <code className="font-mono text-[0.9em] text-ink">email</code>, and{" "}
        <code className="font-mono text-[0.9em] text-ink">profile</code>).
      </p>
      <ul>
        <li>
          We use this information <strong className="font-medium text-ink">solely</strong> to
          create, authenticate, and identify your Subpane account.
        </li>
        <li>
          We do <strong className="font-medium text-ink">not</strong> request access to your Gmail,
          Google Drive, Calendar, Contacts, or any other sensitive Google Workspace data.
        </li>
        <li>
          Subpane&rsquo;s use and transfer of information received from Google APIs adheres to the{" "}
          <strong className="font-medium text-ink">Google API Services User Data Policy</strong>,
          including the <strong className="font-medium text-ink">Limited Use</strong> requirements.
          We do not sell Google user data, use it for advertising, or transfer it to third parties
          except as necessary to operate the authentication service or comply with law.
        </li>
      </ul>

      <h2>4. Cookies &amp; Similar Technologies</h2>
      <ul>
        <li>
          <strong className="font-mono text-ink">subpane.com:</strong> Uses{" "}
          <strong className="font-medium text-ink">no</strong> advertising cookies,{" "}
          <strong className="font-medium text-ink">no</strong> cross-site tracking cookies, and{" "}
          <strong className="font-medium text-ink">no</strong> analytics cookies.
        </li>
        <li>
          <strong className="font-mono text-ink">sso.subpane.com:</strong> Uses{" "}
          <strong className="font-medium text-ink">strictly necessary, first-party cookies</strong>{" "}
          solely to maintain your authenticated session, prevent cross-site request forgery (CSRF),
          and complete OAuth/OIDC redirects. These cookies cannot be disabled while using SSO
          because the login service cannot function without them.
        </li>
      </ul>

      <h2>5. How We Use Your Information &amp; Legal Basis (GDPR)</h2>
      <p>Under GDPR Article 6, we process personal data only when we have a valid legal basis:</p>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse border-y border-hairline text-left text-sm">
          <thead>
            <tr className="border-b border-hairline bg-surface/60">
              <th className="px-4 py-3 font-medium text-ink">Purpose</th>
              <th className="px-4 py-3 font-medium text-ink">Legal Basis</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline text-secondary">
            <tr>
              <td className="px-4 py-3">Creating, managing, and authenticating your SSO account</td>
              <td className="px-4 py-3">
                <strong className="font-medium text-ink">Performance of a Contract</strong>{" "}
                (Art. 6(1)(b))
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">
                Securing <span className="font-mono text-ink">sso.subpane.com</span>, preventing
                fraud/abuse, and debugging outages
              </td>
              <td className="px-4 py-3">
                <strong className="font-medium text-ink">Legitimate Interest</strong>{" "}
                (Art. 6(1)(f))
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">
                Measuring aggregate, non-personal traffic on{" "}
                <span className="font-mono text-ink">subpane.com</span>
              </td>
              <td className="px-4 py-3">
                <strong className="font-medium text-ink">Legitimate Interest</strong>{" "}
                (Art. 6(1)(f))
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">Responding to support, legal, or security emails</td>
              <td className="px-4 py-3">
                <strong className="font-medium text-ink">Legitimate Interest</strong> /{" "}
                <strong className="font-medium text-ink">Contract</strong>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">Complying with lawful government or court requests</td>
              <td className="px-4 py-3">
                <strong className="font-medium text-ink">Legal Obligation</strong> (Art. 6(1)(c))
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>6. How We Share Information</h2>
      <p>
        We do <strong className="font-medium text-ink">not</strong> sell, rent, or trade your
        personal data. We share information only with:
      </p>
      <ol>
        <li>
          <strong className="font-medium text-ink">Authorized Subpane products &amp; apps:</strong>{" "}
          When you sign in to a product (e.g., <span className="font-mono text-ink">onbree</span>,{" "}
          <span className="font-mono text-ink">slashbill</span>,{" "}
          <span className="font-mono text-ink">paypane</span>) using Subpane SSO, we pass only the
          identity claims required by that application (such as your user ID, email, and name).
        </li>
        <li>
          <strong className="font-medium text-ink">
            Infrastructure &amp; service providers (Subprocessors):
          </strong>
          <ul>
            <li>
              <strong className="font-medium text-ink">Cloudflare, Inc.</strong> — DNS, reverse
              proxy/tunnel routing, DDoS protection, TLS termination, and privacy-first web
              analytics.
            </li>
            <li>
              <strong className="font-medium text-ink">EU-based hosting &amp; mail servers</strong>{" "}
              — To host <span className="font-mono text-ink">sso.subpane.com</span>, our database,
              and transactional/support email.
            </li>
          </ul>
        </li>
        <li>
          <strong className="font-medium text-ink">Legal requirements:</strong> Where required to
          comply with applicable law, regulation, legal process, or enforceable governmental
          request.
        </li>
      </ol>

      <h2>7. International Data Transfers</h2>
      <p>
        Our core services and SSO database are hosted in the{" "}
        <strong className="font-medium text-ink">European Union</strong>. Some infrastructure
        providers (such as Cloudflare) operate global networks and may process routing or technical
        metadata outside the European Economic Area (EEA). Where personal data is transferred
        outside the EEA, we rely on appropriate safeguards recognized under the GDPR, such as the{" "}
        <strong className="font-medium text-ink">EU-U.S. Data Privacy Framework</strong> or{" "}
        <strong className="font-medium text-ink">Standard Contractual Clauses (SCCs)</strong>.
      </p>

      <h2>8. Data Retention</h2>
      <p>We keep personal data only for as long as necessary for the purposes described in this policy:</p>
      <ul>
        <li>
          <strong className="font-medium text-ink">SSO account data:</strong> Retained for as long
          as your account remains active. When you request account deletion, your profile and
          authentication credentials are permanently removed within{" "}
          <strong className="font-medium text-ink">30 days</strong> (except where brief retention is
          required by law or in encrypted backups that expire automatically).
        </li>
        <li>
          <strong className="font-medium text-ink">Security &amp; authentication logs:</strong>{" "}
          Retained on a rolling basis for up to{" "}
          <strong className="font-medium text-ink">90 days</strong> for security monitoring, abuse
          prevention, and troubleshooting, then deleted or anonymized.
        </li>
        <li>
          <strong className="font-medium text-ink">Support, legal, and security emails:</strong>{" "}
          Retained only as long as needed to resolve the request and maintain basic audit records.
        </li>
      </ul>

      <h2>9. Security Measures</h2>
      <p>We apply appropriate technical and organizational measures to protect your data, including:</p>
      <ul>
        <li>TLS encryption in transit for all web, API, and email traffic.</li>
        <li>
          Salted password hashing and support for{" "}
          <strong className="font-medium text-ink">Passkeys / WebAuthn</strong> and{" "}
          <strong className="font-medium text-ink">TOTP 2FA</strong>.
        </li>
        <li>Strict access controls, network isolation, and minimal data collection.</li>
      </ul>
      <p>
        No method of transmission or storage is 100% immune from risk. If you believe you have
        discovered a vulnerability in our Services, please report it responsibly to{" "}
        <a href="mailto:security@subpane.com" className={linkClass}>
          security@subpane.com
        </a>
        .
      </p>

      <h2>10. Your Rights (GDPR &amp; EEA/UK Residents)</h2>
      <p>
        If you are located in the EEA, UK, or a jurisdiction with similar privacy laws, you have the
        right to:
      </p>
      <ul>
        <li>
          <strong className="font-medium text-ink">Access</strong> the personal data we hold about
          you.
        </li>
        <li>
          <strong className="font-medium text-ink">Rectify</strong> inaccurate or incomplete personal
          data.
        </li>
        <li>
          <strong className="font-medium text-ink">Erase</strong> (&ldquo;right to be
          forgotten&rdquo;) your personal data, subject to legal obligations.
        </li>
        <li>
          <strong className="font-medium text-ink">Restrict</strong> or{" "}
          <strong className="font-medium text-ink">object</strong> to certain processing of your
          data.
        </li>
        <li>
          <strong className="font-medium text-ink">Data portability</strong> — receive your account
          data in a structured, machine-readable format.
        </li>
        <li>
          <strong className="font-medium text-ink">Withdraw consent</strong> at any time where
          processing is based on consent.
        </li>
      </ul>
      <p>
        To exercise any of these rights, email{" "}
        <a href="mailto:legal@subpane.com" className={linkClass}>
          legal@subpane.com
        </a>
        . We will respond within <strong className="font-medium text-ink">30 days</strong>.
      </p>
      <p>
        You also have the right to lodge a complaint with a supervisory authority. In Estonia, this
        is the{" "}
        <strong className="font-medium text-ink">
          Estonian Data Protection Inspectorate (<em>Andmekaitse Inspektsioon</em>)
        </strong>{" "}
        at{" "}
        <a
          href="https://www.aki.ee"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          aki.ee
        </a>
        .
      </p>

      <h2>11. Children&rsquo;s Privacy</h2>
      <p>
        The Services are not intended for individuals under{" "}
        <strong className="font-medium text-ink">16 years of age</strong> (or the minimum age
        required to consent to data processing in your country). We do not knowingly collect
        personal data from children. If you believe a child has created a Subpane account, please
        contact{" "}
        <a href="mailto:legal@subpane.com" className={linkClass}>
          legal@subpane.com
        </a>{" "}
        so we can remove it.
      </p>

      <h2>12. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy as our studio and SSO evolve. Any changes will be posted
        on this page with an updated{" "}
        <strong className="font-medium text-ink">&ldquo;Last updated&rdquo;</strong> date at the
        top. For material changes affecting active SSO account holders, we may provide notice by
        email or inside the SSO interface.
      </p>
    </LegalLayout>
  );
}
