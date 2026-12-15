import { Link } from 'react-router-dom';
import { Container } from '../components/common/Container';
import { PageMeta } from '../components/common/PageMeta';
import { organizationName, pageMeta, productName } from '../data/siteContent';

export function About() {
  return (
    <>
      <PageMeta meta={pageMeta.about} />

      <section className="hero hero--brand">
        <Container narrow>
          <p className="section__eyebrow">About</p>
          <h1>
            About <span className="text-brand">{organizationName}</span>
          </h1>
          <p className="hero__lead">
            {organizationName} is a software and technology organization dedicated to building
            dependable digital products and communication experiences.
          </p>
        </Container>
      </section>

      <section className="section">
        <Container narrow>
          <div className="prose">
            <h2>Organization overview</h2>
            <p>
              We focus on mobile and software solutions that solve practical communication needs.
              Our team emphasizes maintainable engineering, accessible design, and clear product
              direction as we grow {productName} and related services.
            </p>

            <h2>Mission</h2>
            <p>
              To create technology that helps people communicate effectively—whether through
              one-to-one messages, voice and video calls, or structured group and community
              conversations.
            </p>

            <h2>Vision</h2>
            <p>
              To deliver communication tools that feel reliable and purposeful, with privacy and
              user control considered throughout the product lifecycle.
            </p>

            <h2>What we build</h2>
            <p>
              {productName} is our mobile application for messaging, calling, and group
              communication. We continue to iterate on {productName} while keeping descriptions and
              policies aligned with what is publicly available and legally reviewed.
            </p>

            <p>
              <Link to="/whibe" className="btn btn--secondary">
                Learn about {productName}
              </Link>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}