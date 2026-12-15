import { Menu, X } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { organizationBrandName, primaryNav } from '../../data/siteContent';
import { Container } from '../common/Container';
import './Header.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <Container>
        <div className="site-header__inner">
          <Link to="/" className="site-header__brand" aria-label={`${organizationBrandName} home`}>
            <span className="site-header__mark" aria-hidden="true">
              H
            </span>
            <span className="site-header__name">{organizationBrandName}</span>
          </Link>

          <nav className="site-header__nav" aria-label="Primary">
            <ul className="site-header__nav-list">
              {primaryNav.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      isActive ? 'site-header__link site-header__link--active' : 'site-header__link'
                    }
                    end={item.path === '/'}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="site-header__cta btn btn--primary">
              Contact
            </Link>
          </nav>

          <button
            type="button"
            className="site-header__menu-btn"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <div className="site-header__mobile-panel" id={menuId}>
          <nav aria-label="Mobile primary">
            <ul className="site-header__mobile-list">
              {primaryNav.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      isActive
                        ? 'site-header__mobile-link site-header__mobile-link--active'
                        : 'site-header__mobile-link'
                    }
                    end={item.path === '/'}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <Link to="/contact" className="site-header__mobile-link site-header__mobile-cta">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}