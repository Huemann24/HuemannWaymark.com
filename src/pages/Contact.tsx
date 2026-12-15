import { Container } from '../components/common/Container';
import { FormattedAddress } from '../components/common/FormattedAddress';
import { PageMeta } from '../components/common/PageMeta';
import {
  businessAddressLines,
  organizationName,
  pageMeta,
  productName,
  supportEmail,
  supportPhone,
} from '../data/siteContent';
import { mailtoHref, telHref } from '../utils/contactLinks';

export function Contact() {
  const emailLink = mailtoHref(supportEmail);
  const phoneLink = telHref(supportPhone);

  return (
    <>
      <PageMeta meta={pageMeta.contact} />

      <section className="hero hero--brand">
        <Container narrow>
          <p className="section__eyebrow">Contact</p>
          <h1>
            Contact <span className="text-brand">{organizationName}</span>
          </h1>
          <p className="hero__lead">
            Reach out for general inquiries about {organizationName} or {productName}. Our support
            team is available by email and phone from our office in Ahmedabad, Gujarat.
          </p>
        </Container>
      </section>

      <section className="section">
        <Container narrow>
          <div className="contact-shell">
            <div className="card card--accent-top">
              <ul className="contact-list">
                <li>
                  <span className="contact-list__label">Organization</span>
                  <span className="contact-list__value">{organizationName}</span>
                </li>
                <li>
                  <span className="contact-list__label">Support email</span>
                  {emailLink ? (
                    <a href={emailLink} className="contact-list__value link-brand">
                      {supportEmail}
                    </a>
                  ) : (
                    <span className="contact-list__value">{supportEmail}</span>
                  )}
                </li>
                <li>
                  <span className="contact-list__label">Support contact</span>
                  {phoneLink ? (
                    <a href={phoneLink} className="contact-list__value link-brand">
                      {supportPhone}
                    </a>
                  ) : (
                    <span className="contact-list__value">{supportPhone}</span>
                  )}
                </li>
                <li>
                  <span className="contact-list__label">Business address</span>
                  <FormattedAddress lines={businessAddressLines} />
                </li>
              </ul>
            </div>

            <aside className="contact-shell__aside">
              <h3>Office location</h3>
              <p>
                Visit or correspond with us at our registered business address near Sola, Ahmedabad.
              </p>
              <FormattedAddress
                lines={businessAddressLines}
                className="contact-list__value"
              />
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}