'use client';

import { useThemeStore } from '@/store/themeStore';

export function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function() {
            try {
              var theme = JSON.parse(localStorage.getItem('theme-preference') || '{}');
              document.documentElement.setAttribute('data-theme', theme.state?.theme || 'dark');
            } catch(e) {
              document.documentElement.setAttribute('data-theme', 'dark');
            }
          })();
        `,
      }}
    />
  );
}
