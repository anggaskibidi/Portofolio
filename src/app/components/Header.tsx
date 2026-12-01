import {Menu, Moon, Sun, X} from 'lucide-react';
import {useState} from 'react';
import {PROFILE} from '../data/profile';
import type {ThemeMode} from '../utils/theme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: (originElement?: HTMLElement | null) => void;
  instantHeader: boolean;
}

const NAV_LINKS = [
  {href: '#projects', label: 'Projects'},
  {href: '#explorer', label: 'Explorer'},
  {href: '#about', label: 'About'},
  {href: '#experience', label: 'Experience'},
  {href: '#certificates', label: 'Certificates'},
  {href: '#skills', label: 'Skills'},
  {href: '#contact', label: 'Contact'},
];

export function Header({theme, onToggleTheme, instantHeader}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`site-header${instantHeader ? ' instant' : ''}`}>
      <nav
        className={`wrap site-nav${menuOpen ? ' open' : ''}`}
        id="nav"
        aria-label="Navigasi utama"
      >
        <a className="logo" href="#home">
          {PROFILE.brandName}
          <span>.</span>
        </a>

        <ul className="nav-menu" id="menu">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="ib"
          id="theme"
          onClick={(event) => onToggleTheme(event.currentTarget)}
          aria-label={
            theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'
          }
          title={theme === 'dark' ? 'Tema terang' : 'Tema gelap'}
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
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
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
