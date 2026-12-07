'use client';

import { useState } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from '@/theme';

export default function ThemeRegistry({ children }) {
  const [{ cache, flush }] = useState(() => {
    const cache = createCache({ key: 'mui' });
    cache.compat = true;
    const previousInsert = cache.insert;
    let inserted = [];
    cache.insert = (...args) => {
      const serialized = args[1];
      if (cache.inserted[serialized.name] === undefined) inserted.push(serialized.name);
      return previousInsert(...args);
    };
    return { cache, flush: () => { const names = inserted; inserted = []; return names; } };
  });

  // Flush styles into the document head instead of inserting style siblings
  // into the server-rendered content, keeping hydration consistent.
  useServerInsertedHTML(() => {
    const names = flush();
    if (!names.length) return null;
    const styles = names.map(name => cache.inserted[name]).join('');
    return <style data-emotion={`${cache.key} ${names.join(' ')}`} dangerouslySetInnerHTML={{ __html: styles }} />;
  });

  return <CacheProvider value={cache}><ThemeProvider theme={theme}><CssBaseline />{children}</ThemeProvider></CacheProvider>;
}
