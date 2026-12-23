import {Menu, Moon, Sun, X} from 'lucide-react';
import {useState} from 'react';
import {getLocalizedProfile, UI_COPY, type Language} from '../i18n/translations';
import type {ThemeMode} from '../utils/theme';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  theme: ThemeMode;
  onToggleTheme: (originElement?: HTMLElement | null) => void;
  instantHeader: boolean;
}

export function Header({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  instantHeader,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = UI_COPY[lang];
  const profile = getLocalizedProfile(lang);

  const navLinks = [
    {href: '#projects', label: copy.nav.projects},
    {href: '#explorer', label: copy.nav.explorer},
    {href: '#about', label: copy.nav.about},
    {href: '#experience', label: copy.nav.experience},
    {href: '#certificates', label: copy.nav.certificates},
    {href: '#skills', label: copy.nav.skills},
    {href: '#guestbook', label: copy.nav.guestbook},
    {href: '#contact', label: copy.nav.contact},
  ];

  return (
    <header className={`site-header${instantHeader ? ' instant' : ''}`}>
      <nav
        className={`wrap site-nav${menuOpen ? ' open' : ''}`}
        id="nav"
        aria-label={copy.navAriaLabel}
      >
        <a className="logo" href="#home">
          {profile.brandName}
          <span>.</span>
        </a>

        <ul className="nav-menu" id="menu">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="lang-toggle"
          id="lang"
          data-lang={lang}
          onClick={onToggleLang}
          aria-label={copy.langToggle.ariaLabel}
          title={
            lang === 'en' ? copy.langToggle.toIdTitle : copy.langToggle.toEnTitle
          }
        >
          <span className="lang-toggle-thumb" aria-hidden="true" />
          <span
            className={`lang-toggle-opt${lang === 'en' ? ' is-active' : ''}`}
          >
            EN
          </span>
          <span
            className={`lang-toggle-opt${lang === 'id' ? ' is-active' : ''}`}
          >
            ID
          </span>
        </button>

        <button
          type="button"
          className="ib"
          id="theme"
          onClick={(event) => onToggleTheme(event.currentTarget)}
          aria-label={
            theme === 'dark'
              ? copy.themeToggle.toLightAria
              : copy.themeToggle.toDarkAria
          }
          title={
            theme === 'dark'
              ? copy.themeToggle.toLightTitle
              : copy.themeToggle.toDarkTitle
          }
        >
          <span key={theme} className="theme-icon-pop" aria-hidden="true">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </span>
        </button>

        <button
          type="button"
          className="ib burger-btn"
          id="burger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? copy.menu.close : copy.menu.open}
          aria-expanded={menuOpen}
          aria-controls="menu"
        >
          {menuOpen ? (
            <X size={18} aria-hidden="true" />
          ) : (
            <Menu size={18} aria-hidden="true" />
          )}
        </button>
      </nav>
    </header>
  );
}
