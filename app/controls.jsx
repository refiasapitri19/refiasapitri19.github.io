'use client';

import { ArrowUpRight, Menu, Moon, Sun } from 'lucide-react';
import { useRef } from 'react';

export function HeaderControls({ lang, ui, nav }) {
  const menu = useRef(null);
  const menuToggle = useRef(null);
  const target = lang === 'id' ? '/en/' : '/';
  const nextLang = lang === 'id' ? 'en' : 'id';

  function changeLanguage(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const hash = window.location.hash;
    if (nav.some(([id]) => hash === `#${id}`)) {
      event.preventDefault();
      window.location.assign(target + hash);
    }
  }

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem('refia-theme', theme); } catch {}
  }

  function closeMenu() {
    menu.current.open = false;
  }

  return (
    <div className="header-controls">
      <div className="language-toggle">
        {['id', 'en'].map((choice) => choice === lang ? (
          <span key={choice} aria-current="page" lang={choice}>{choice.toUpperCase()}</span>
        ) : (
          <a key={choice} href={target} hrefLang={nextLang} lang={nextLang} onClick={changeLanguage} aria-label={`${choice.toUpperCase()} · ${ui.language}`}>
            {choice.toUpperCase()}
          </a>
        ))}
      </div>
      <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label={ui.theme} title={ui.theme}>
        <Moon className="moon" size={17} aria-hidden="true" />
        <Sun className="sun" size={18} aria-hidden="true" />
      </button>
      <a className="header-contact" href="#contact">
        {nav.at(-1)[1]} <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      <details className="mobile-menu" ref={menu} onKeyDown={(event) => {
        if (event.key === 'Escape' && menu.current.open) {
          closeMenu();
          menuToggle.current.focus();
        }
      }}>
        <summary className="icon-button" ref={menuToggle} aria-label={ui.menu}>
          <Menu size={20} aria-hidden="true" />
        </summary>
        <nav aria-label={ui.nav}>
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
      </details>
    </div>
  );
}
