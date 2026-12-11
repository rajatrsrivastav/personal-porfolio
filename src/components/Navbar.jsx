'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronUp, FileText } from 'lucide-react';
import { resumeUrl } from '../content/links';
import ThemeToggle from './ThemeToggle';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'activity', label: 'Open source', path: '/contributions' },
  { id: 'blog', label: 'Writing', path: '/blog' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

function SectionLinks({ pathname, current, onNavigate }) {
  const isHome = pathname === '/';
  return (
    <ul className="nb-links">
      {sections.map(({ id, label, path }) => {
        const isCurrent = isHome
          ? current === id
          : pathname === path || (path && pathname.startsWith(path + '/'));
        return (
          <li key={id}>
            <a
              href={isHome ? '#' + id : path ?? '/#' + id}
              aria-current={isCurrent ? (pathname === path ? 'page' : 'location') : undefined}
              onClick={event => onNavigate(event, id)}
            >
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function Navbar() {
  const pathname = usePathname() ?? '/';
  const [active, setActive] = useState('home');
  const disclosure = useRef(null);

  useEffect(() => {
    if (pathname !== '/') return;
    const targets = sections.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!targets.length) return;

    let frame = 0;
    function update() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const marker = Math.min(window.innerHeight * 0.35, 240);
        const last = targets[targets.length - 1];
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        let section = targets[0];
        for (const target of targets) {
          if (target.getBoundingClientRect().top <= marker) section = target;
        }
        if (atBottom) section = last;
        setActive(section?.id ?? 'home');
      });
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  function navigate(event, id) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (disclosure.current) disclosure.current.open = false;
    if (pathname === '/') document.getElementById(id)?.focus({ preventScroll: true });
  }

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !disclosure.current?.open) return;
    disclosure.current.open = false;
    disclosure.current.querySelector('summary')?.focus();
  }

  if (pathname.startsWith('/admin')) return null;

  return (
    <header className="nb-wrap" onKeyDown={closeOnEscape}>
      <nav className="nb-nav" aria-label="Main navigation">
        <div className="nb-desktop">
          <SectionLinks pathname={pathname} current={active} onNavigate={navigate} />
        </div>
        <details ref={disclosure} className="nb-mobile">
          <summary className="nb-action">
            <ChevronUp size={16} aria-hidden="true" />
            Sections
          </summary>
          <SectionLinks pathname={pathname} current={active} onNavigate={navigate} />
        </details>
        <div className="nb-actions">
          <a className="nb-action" href={resumeUrl}>
            <FileText size={16} aria-hidden="true" />
            Résumé
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
