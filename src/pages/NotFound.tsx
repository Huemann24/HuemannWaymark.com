import { Link } from 'react-router-dom';
import { Container } from '../components/common/Container';
import { PageMeta } from '../components/common/PageMeta';

export function NotFound() {
  return (
    <>
      <PageMeta
        meta={{
          title: 'Page Not Found — Huemannwaymark',
          description: 'The page you requested could not be found.',
          path: '/404',
        }}
      />
      <section className="section">
        <Container narrow>
          <h1>Page not found</h1>
          <p>The page you are looking for does not exist or may have moved.</p>
          <p>
            <Link to="/" className="btn btn--primary">
              Return home
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}