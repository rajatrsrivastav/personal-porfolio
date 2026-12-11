import { useEffect, useState } from 'react';

export default function usePosts(slug) {
  const [state, setState] = useState({ posts: [], loading: true, error: '' });

  useEffect(() => {
    const controller = new AbortController();
    const url = slug ? `/api/posts/${encodeURIComponent(slug)}` : '/api/posts';
    const refresh = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (slug && response.status === 404) {
          setState({ posts: [], loading: false, error: '' });
          return;
        }
        if (!response.ok) throw new Error('Unable to load posts.');
        const data = await response.json();
        setState({ posts: slug ? [data] : data, loading: false, error: '' });
      } catch (error) {
        if (error.name !== 'AbortError') setState({ posts: [], loading: false, error: 'Unable to load posts. Please try again later.' });
      }
    };
    refresh();
    window.addEventListener('focus', refresh);
    const timer = setInterval(refresh, 15000);
    return () => {
      controller.abort();
      window.removeEventListener('focus', refresh);
      clearInterval(timer);
    };
  }, [slug]);

  return state;
}
