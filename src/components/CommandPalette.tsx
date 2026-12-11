'use client';

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { email, githubUrl, linkedinUrl, resumeUrl } from '../content/links';
import { sections } from '../content/navigation';
import { activeTheme, chooseTheme } from '../utils/theme';

type ProjectLink = { id: string; title: string };
type Command = {
  id: string;
  title: string;
  group: string;
  keywords?: string;
} & ({ href: string } | { action: 'copy' | 'theme' });

export default function CommandPalette({ projectLinks }: { projectLinks: ProjectLink[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const listId = useId();
  const titleId = listId + '-title';
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const pendingFocus = useRef<string | null>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copyError, setCopyError] = useState(false);
  const [notice, setNotice] = useState('');

  const commands: Command[] = [
    ...sections.map(section => ({
      id: section.id, title: section.label, group: 'Section',
      href: section.path && pathname !== '/' ? section.path : '/#' + section.id,
    })),
    ...projectLinks.map(project => ({
      id: project.id, title: project.title, group: 'Project', href: '/#' + project.id,
    })),
    { id: 'resume', title: 'Open résumé', group: 'Link', keywords: 'resume cv download', href: resumeUrl },
    { id: 'copy', title: 'Copy email address', group: 'Action', keywords: email, action: 'copy' },
    { id: 'theme', title: 'Toggle theme', group: 'Action', keywords: 'dark light color', action: 'theme' },
    { id: 'github', title: 'GitHub profile', group: 'Link', href: githubUrl },
    { id: 'linkedin', title: 'LinkedIn profile', group: 'Link', href: linkedinUrl },
  ];
  const words = query.toLowerCase().trim().split(/\s+/);
  const results = commands.filter(({ title, group, keywords }) =>
    words.every(word => `${title} ${group} ${keywords ?? ''}`.toLowerCase().includes(word)));
  const active = results[activeIndex];
  const optionId = active && `${listId}-${active.id}`;

  const open = useCallback((opener?: HTMLElement) => {
    const modal = dialog.current;
    if (!modal || modal.open) return;
    const focused = document.activeElement;
    previousFocus.current = opener ?? (focused instanceof HTMLElement && focused !== document.body ? focused : trigger.current);
    setQuery('');
    setActiveIndex(0);
    setCopyError(false);
    modal.showModal();
    input.current?.focus();
  }, []);

  useEffect(() => {
    function shortcut(event: globalThis.KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      if (event.repeat) return;
      if (dialog.current?.open) dialog.current.close();
      else open();
    }
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, [open]);

  useEffect(() => {
    if (pathname === null || pendingFocus.current === null) return;
    const target = document.getElementById(pendingFocus.current);
    pendingFocus.current = null;
    target?.focus({ preventScroll: true });
  }, [pathname]);

  useEffect(() => {
    if (optionId && dialog.current?.open) document.getElementById(optionId)?.scrollIntoView({ block: 'nearest' });
  }, [optionId]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  async function run(command: Command) {
    if ('action' in command) {
      if (command.action === 'theme') {
        chooseTheme(activeTheme() === 'dark' ? 'light' : 'dark');
      } else {
        try {
          await navigator.clipboard.writeText(email);
          setNotice('Email address copied.');
        } catch {
          setCopyError(true);
          return;
        }
      }
      dialog.current?.close();
      return;
    }

    const href = command.href;
    if (!href.startsWith('/')) {
      dialog.current?.close();
      window.location.assign(href);
      return;
    }

    previousFocus.current = null;
    dialog.current?.close();
    const [path, hash] = href.split('#');
    if (path === pathname && hash) {
      const target = document.getElementById(hash);
      window.history.pushState(null, '', href);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView();
    } else if (path !== pathname) {
      pendingFocus.current = hash ?? 'main-content';
      router.push(href);
    } else {
      document.getElementById('main-content')?.focus();
    }
  }

  function handleSearchKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' && active) {
      event.preventDefault();
      void run(active);
    } else if (results.length && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex(index => (index + step + results.length) % results.length);
    }
  }

  function handleDialogKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'Escape') event.stopPropagation();
    if (event.key !== 'Tab') return;
    event.preventDefault();
    const next = document.activeElement === input.current ? closeButton.current : input.current;
    next?.focus();
  }

  return (
    <>
      <button
        type="button"
        className="nb-action palette-trigger"
        ref={trigger}
        onClick={event => open(event.currentTarget)}
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        title="Open command palette (Ctrl+K or ⌘K)"
      >
        <Search size={17} aria-hidden="true" />
        <span className="sr-only">Open command palette</span>
        <kbd>⌘ / Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="command-dialog"
        aria-labelledby={titleId}
        onKeyDown={handleDialogKeys}
        onClose={() => {
          previousFocus.current?.focus({ preventScroll: true });
          previousFocus.current = null;
        }}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="palette-panel">
          <h2 id={titleId} className="sr-only">Command palette</h2>
          <div className="palette-search">
            <Search size={20} aria-hidden="true" />
            <input
              ref={input}
              role="combobox"
              aria-label="Search commands"
              aria-autocomplete="list"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={optionId}
              autoComplete="off"
              spellCheck={false}
              placeholder="Search commands…"
              value={query}
              onChange={event => {
                setQuery(event.target.value);
                setActiveIndex(0);
                setCopyError(false);
              }}
              onKeyDown={handleSearchKeys}
            />
            <button className="nb-action" type="button" ref={closeButton} aria-label="Close command palette" onClick={() => dialog.current?.close()}>
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <ul className="palette-options" id={listId} role="listbox" aria-label="Commands">
            {results.map((command, index) => (
              <li
                id={`${listId}-${command.id}`}
                key={command.id}
                role="option"
                aria-selected={index === activeIndex}
                onMouseDown={event => event.preventDefault()}
                onClick={() => void run(command)}
              >
                <span>{command.title}</span>
                <small>{command.group}</small>
                <ArrowUpRight size={15} aria-hidden="true" />
              </li>
            ))}
          </ul>
          {!results.length && <p className="palette-message" role="status">No matching commands.</p>}
          {copyError && <p className="palette-message" role="status">Copy unavailable. Email address is {email}.</p>}
        </div>
      </dialog>
      <div role="status" className={notice ? 'palette-notice' : 'sr-only'}>{notice}</div>
    </>
  );
}
