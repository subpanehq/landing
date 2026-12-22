import { LegalLayout } from "../components/LegalLayout";

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

const linkClass =
  "font-mono text-ink underline decoration-white/20 underline-offset-4 transition-colors duration-150 ease-editorial hover:decoration-white";

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <LegalLayout
      title="Terms of Service"
      lastUpdated="December 21, 2026"
      effectiveDate="December 21, 2026"
      onNavigate={onNavigate}
      switcher={{
        label: "Also read: Privacy Policy",
        href: "/privacy",
        direction: "prev",
      }}
    >
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of{" "}
        <a href="https://subpane.com" className={linkClass}>
          https://subpane.com
        </a>{" "}
        and <strong className="font-medium text-ink">Subpane SSO</strong> at{" "}
        <a href="https://sso.subpane.com" className={linkClass}>
          https://sso.subpane.com
        </a>{" "}
        (collectively, the &ldquo;Services&rdquo;), operated by{" "}
        <strong className="font-medium text-ink">Subpane</strong> (&ldquo;we&rdquo;,
        &ldquo;us&rdquo;, &ldquo;our&rdquo;), an independent software studio based in Estonia.
      </p>
      <p>
        By accessing or using the Services, you agree to be bound by these Terms. If you do not
        agree, do not use the Services. Individual products operated by Subpane (such as{" "}
        <strong className="font-medium text-ink">onbree</strong>,{" "}
        <strong className="font-medium text-ink">slashbill</strong>, and{" "}
        <strong className="font-medium text-ink">kintpay</strong>) may maintain separate terms that
        govern your use of those specific products.
      </p>

      <h2>1. Eligibility &amp; Scope</h2>
      <p>
        You must be at least <strong className="font-medium text-ink">16 years old</strong> (or the
        age of digital consent in your jurisdiction) and legally capable of entering into these Terms
        to create or use a Subpane SSO account.
      </p>
      <p>These Terms cover:</p>
      <ul>
        <li>
          Browsing and interacting with the Subpane studio website (
          <span className="font-mono text-ink">subpane.com</span>).
        </li>
        <li>
          Creating, managing, and authenticating with a Subpane account via{" "}
          <span className="font-mono text-ink">sso.subpane.com</span> (including signing in with
          email/password, passkeys, or third-party OAuth providers such as Google or GitHub).
        </li>
      </ul>

      <h2>2. Accounts &amp; Security</h2>
      <ul>
        <li>
          <strong className="font-medium text-ink">Accurate information:</strong> You agree to
          provide accurate, current contact information (such as a valid email address) so we can
          send security alerts, email verification links, and password resets.
        </li>
        <li>
          <strong className="font-medium text-ink">Credential security:</strong> You are responsible
          for maintaining the confidentiality of your password, passkeys, 2FA devices, and active
          sessions, and for all activity conducted through your account.
        </li>
        <li>
          <strong className="font-medium text-ink">Unauthorized access:</strong> Notify us
          immediately at{" "}
          <a href="mailto:security@subpane.com" className={linkClass}>
            security@subpane.com
          </a>{" "}
          if you suspect unauthorized access to or compromise of your account.
        </li>
        <li>
          <strong className="font-medium text-ink">One owner per account:</strong> Subpane SSO
          accounts are intended for the individual who registered them. Do not sell, trade, or share
          account credentials.
        </li>
      </ul>

      <h2>3. Acceptable Use</h2>
      <p>You agree not to use the Services to:</p>
      <ul>
        <li>Violate any applicable local, national, or international law or regulation.</li>
        <li>
          Attempt to probe, scan, reverse-engineer, exploit, or bypass authentication or security
          controls on <span className="font-mono text-ink">subpane.com</span> or{" "}
          <span className="font-mono text-ink">sso.subpane.com</span> (unless expressly authorized by
          us in writing).
        </li>
        <li>
          Conduct credential stuffing, brute-force attacks, automated scraping, phishing, or
          denial-of-service (DoS/DDoS) attacks.
        </li>
        <li>
          Impersonate another person, entity, or Subpane representative, or misrepresent your
          affiliation.
        </li>
        <li>
          Interfere with the normal operation, integrity, or performance of the Services for other
          users.
        </li>
      </ul>

      <h2>4. Suspension &amp; Termination</h2>
      <ul>
        <li>
          <strong className="font-medium text-ink">By you:</strong> You may stop using the Services
          at any time and request permanent deletion of your Subpane SSO account by emailing{" "}
          <a href="mailto:legal@subpane.com" className={linkClass}>
            legal@subpane.com
          </a>
          .
        </li>
        <li>
          <strong className="font-medium text-ink">By us:</strong> We reserve the right to suspend,
          restrict, or terminate your access to{" "}
          <span className="font-mono text-ink">sso.subpane.com</span> (with or without prior notice)
          if we reasonably believe you have violated these Terms, created a security risk, or
          engaged in fraudulent or unlawful activity.
        </li>
      </ul>

      <h2>5. Third-Party Services &amp; Links</h2>
      <p>
        The Services may link to external websites (such as GitHub) or allow you to authenticate
        using third-party OAuth providers (such as Google or GitHub). We are not responsible for the
        availability, content, security, or privacy practices of third-party services. Your use of
        those services is governed by their respective terms and policies.
      </p>

      <h2>6. Intellectual Property</h2>
      <p>
        The <strong className="font-medium text-ink">Subpane</strong> name, interlocking{" "}
        <strong className="font-medium text-ink">S</strong> mark, wordmark, website design, copy,
        and visual assets are the exclusive property of Subpane and are protected by copyright and
        trademark laws. Except as expressly permitted by us, you may not copy, modify, redistribute,
        or use our branding in a way that suggests endorsement or affiliation.
      </p>

      <h2>7. Disclaimers</h2>
      <p>
        The Services are provided{" "}
        <strong className="font-medium text-ink">&ldquo;as is&rdquo;</strong> and{" "}
        <strong className="font-medium text-ink">&ldquo;as available&rdquo;</strong>, without
        warranties of any kind, whether express, implied, or statutory, including implied warranties
        of merchantability, fitness for a particular purpose, and non-infringement. While we strive
        to keep <span className="font-mono text-ink">subpane.com</span> and{" "}
        <span className="font-mono text-ink">sso.subpane.com</span> fast, reliable, and secure, we
        do not guarantee uninterrupted, error-free, or completely secure operation.
      </p>

      <h2>8. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by applicable law, Subpane shall not be liable for any
        indirect, incidental, special, consequential, or punitive damages, or any loss of profits,
        data, or goodwill, arising out of or related to your use of (or inability to use){" "}
        <span className="font-mono text-ink">subpane.com</span> or{" "}
        <span className="font-mono text-ink">sso.subpane.com</span>.
      </p>
      <p>
        Where liability cannot be excluded under applicable law (including mandatory consumer rights
        in the EU), our liability is limited to the maximum extent permitted by law.
      </p>

      <h2>9. Changes to the Services or Terms</h2>
      <p>
        We may modify or discontinue parts of the Services at any time. We may also update these
        Terms from time to time by posting the revised version on this page with an updated{" "}
        <strong className="font-medium text-ink">&ldquo;Last updated&rdquo;</strong> date. Your
        continued use of the Services after changes take effect constitutes acceptance of the
        updated Terms.
      </p>

      <h2>10. Governing Law</h2>
      <p>
        These Terms are governed by the laws of the{" "}
        <strong className="font-medium text-ink">Republic of Estonia</strong>, without regard to
        conflict-of-law principles, and subject to mandatory consumer protection laws of your
        country of residence if you reside in the European Union.
      </p>

      <h2>11. Contact</h2>
      <ul>
        <li>
          <strong className="font-medium text-ink">General Inquiries:</strong>{" "}
          <a href="mailto:hello@subpane.com" className={linkClass}>
            hello@subpane.com
          </a>
        </li>
        <li>
          <strong className="font-medium text-ink">Legal &amp; Privacy Requests:</strong>{" "}
          <a href="mailto:legal@subpane.com" className={linkClass}>
            legal@subpane.com
          </a>
        </li>
        <li>
          <strong className="font-medium text-ink">Security Reports:</strong>{" "}
          <a href="mailto:security@subpane.com" className={linkClass}>
            security@subpane.com
          </a>
        </li>
      </ul>
    </LegalLayout>
  );
}
