import { Link } from 'react-router-dom';
import {
  contactEmail,
  footerNav,
  organizationName,
  productName,
  supportPhone,
} from '../../data/siteContent';
import { mailtoHref, telHref } from '../../utils/contactLinks';
import { Container } from '../common/Container';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();
  const emailHref = mailtoHref(contactEmail);
  const phoneHref = telHref(supportPhone);

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__grid">
          <div className="site-footer__brand-block">
            <p className="site-footer__brand">{organizationName}</p>
            <p className="site-footer__desc">
              {organizationName} is a software and technology organization focused on building
              useful digital products, including {productName}, our mobile communication
              application.
            </p>
          </div>

          <div className="site-footer__links-block">
            <p className="site-footer__heading">Explore</p>
            <ul className="site-footer__links">
              {footerNav.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__contact-block">
            <p className="site-footer__heading">Support</p>
            {emailHref ? (
              <a href={emailHref} className="site-footer__email">
                {contactEmail}
              </a>
            ) : (
              <p className="site-footer__email">{contactEmail}</p>
            )}
            {phoneHref ? (
              <a href={phoneHref} className="site-footer__phone">
                {supportPhone}
              </a>
            ) : (
              <p className="site-footer__phone">{supportPhone}</p>
            )}
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {organizationName}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}