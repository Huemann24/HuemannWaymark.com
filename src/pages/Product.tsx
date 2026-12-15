import { Link } from 'react-router-dom';
import { Container } from '../components/common/Container';
import { FeatureIcon } from '../components/common/FeatureIcon';
import { PageMeta } from '../components/common/PageMeta';
import {
  organizationName,
  pageMeta,
  productAvailabilityStatus,
  productName,
  whibeFeatures,
} from '../data/siteContent';

export function Product() {
  return (
    <>
      <PageMeta meta={pageMeta.product} />

      <section className="hero hero--brand">
        <Container narrow>
          <p className="section__eyebrow">Product</p>
          <h1 className="whibe-gradient-text">{productName}</h1>
          <p className="hero__lead">
            {productName} is the mobile communication application developed by {organizationName}.
            It is designed to support everyday messaging, real-time calls, and group-based
            conversations.
          </p>
        </Container>
      </section>

      <section className="section">
        <Container narrow>
          <article className="prose">
            <h2>What is {productName}?</h2>
            <p>
              {productName} is a mobile application from {organizationName} that helps users
              exchange messages and participate in voice and video communication. It also supports
              organized group and community conversations for teams, friends, and shared interests.
            </p>
            <p>{productAvailabilityStatus}</p>
          </article>
        </Container>
      </section>

      <section className="section section--muted">
        <Container>
          <div className="section__header">
            <h2>Core capability areas</h2>
            <p>
              The sections below outline the intended focus areas for {productName}. Replace or
              expand this content once features are confirmed for your public release.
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
        </Container>
      </section>

      <section className="section">
        <Container narrow>
          <article className="prose">
            <h2>Product approach</h2>
            <p>
              We describe {productName} transparently and update this page as capabilities ship.
              Please avoid publishing detailed technical or legal claims until they have been
              verified internally.
            </p>
            <p>
              For support or product questions, visit our <Link to="/contact">contact page</Link>.
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}