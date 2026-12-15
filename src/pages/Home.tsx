import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/common/Container';
import { FeatureIcon } from '../components/common/FeatureIcon';
import { FormattedAddress } from '../components/common/FormattedAddress';
import { PageMeta } from '../components/common/PageMeta';
import {
  businessAddressLines,
  heroHeadline,
  homePillars,
  organizationBrandName,
  organizationName,
  pageMeta,
  productName,
  supportEmail,
  supportPhone,
  tagline,
  whibeFeatures,
} from '../data/siteContent';
import { mailtoHref, telHref } from '../utils/contactLinks';

export function Home() {
  const emailHref = mailtoHref(supportEmail);
  const phoneHref = telHref(supportPhone);

  return (
    <>
      <PageMeta meta={pageMeta.home} />

      <section className="hero hero--brand">
        <Container>
          <div className="hero__grid">
            <div className="hero__copy">
              <p className="section__eyebrow hero__eyebrow">Software &amp; technology</p>
              <h1>
                <span className="whibe-gradient-text">{organizationBrandName}</span>
                <span className="hero__headline-tagline">
                  <br />
                  {tagline}
                </span>
              </h1>
              <p className="visually-hidden">{heroHeadline}</p>
              <p className="hero__lead">
                {organizationName} designs and builds digital products that help people connect.
                Our mobile application, {productName}, brings together messaging, calling, and
                community conversations in one experience.
              </p>
              <div className="hero__actions">
                <Link to="/whibe" className="btn btn--primary">
                  Explore {productName}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn--secondary">
                  Contact
                </Link>
              </div>
            </div>

            <aside className="hero__panel" aria-label={`About ${productName}`}>
              <div className="hero__panel-bar" />
              <div className="hero__panel-body">
                <p className="hero__panel-title">Our product</p>
                <h2 className="text-brand">{productName}</h2>
                <p>
                  {productName} is a mobile application focused on practical communication—helping
                  individuals and groups stay in touch through messages, calls, and organized
                  conversations.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="section section--after-hero" aria-label="Our focus">
        <Container>
          <div className="pillar-grid">
            {homePillars.map((pillar) => (
              <article key={pillar.title} className="card card--lift card--accent-top pillar-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section" aria-labelledby="home-about-heading">
        <Container>
          <div className="section__header">
            <p className="section__eyebrow">Who we are</p>
            <h2 id="home-about-heading">Building useful digital products</h2>
            <p>
              {organizationName} is a technology organization focused on thoughtful software
              engineering, clear user experiences, and reliable communication tools. We develop{' '}
              {productName} as our primary mobile product and continue to refine it based on user
              needs and platform capabilities.
            </p>
          </div>
        </Container>
      </section>

      <section className="section section--muted" aria-labelledby="home-features-heading">
        <Container>
          <div className="section__header section__header--center">
            <p className="section__eyebrow">{productName}</p>
            <h2 id="home-features-heading">Communication built for everyday use</h2>
            <p>
              {productName} is designed around core communication workflows—messaging, calling, and
              spaces for groups and communities.
            </p>
          </div>

          <div className="feature-grid">
            {whibeFeatures.map((feature) => (
              <article key={feature.title} className="card card--lift card--accent-top">
                <div className="card__icon">
                  <FeatureIcon icon={feature.icon} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>

          <p className="section-cta section-cta--center">
            <Link to="/whibe" className="btn btn--secondary">
              View product details
            </Link>
          </p>
        </Container>
      </section>

      <section className="section" id="contact" aria-labelledby="home-contact-heading">
        <Container>
          <div className="section__header">
            <p className="section__eyebrow">Contact us</p>
            <h2 id="home-contact-heading">Get in touch with {organizationName}</h2>
            <p>
              For general inquiries, partnerships, or questions about {productName}, reach out to
              our support team in Ahmedabad or by email and phone.
            </p>
          </div>

          <div className="contact-shell">
            <div className="card contact-card card--accent-top">
              <ul className="contact-list">
                <li>
                  <span className="contact-list__label">Organization</span>
                  <span className="contact-list__value">{organizationName}</span>
                </li>
                <li>
                  <span className="contact-list__label">Support email</span>
                  {emailHref ? (
                    <a href={emailHref} className="contact-list__value link-brand">
                      {supportEmail}
                    </a>
                  ) : (
                    <span className="contact-list__value">{supportEmail}</span>
                  )}
                </li>
                <li>
                  <span className="contact-list__label">Support contact</span>
                  {phoneHref ? (
                    <a href={phoneHref} className="contact-list__value link-brand">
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
              <h3>We&apos;re here to help</h3>
              <p>
                Whether you&apos;re exploring {productName}, reviewing partnership opportunities, or
                need support, our team will respond as soon as possible.
              </p>
              <p className="section-cta">
                <Link to="/contact" className="btn btn--secondary">
                  <Mail size={18} aria-hidden="true" />
                  Full contact page
                </Link>
              </p>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}