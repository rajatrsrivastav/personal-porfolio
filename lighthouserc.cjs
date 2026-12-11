const origin = process.env.PORTFOLIO_TEST_URL || 'http://127.0.0.1:3218';
const device = process.env.LHCI_DEVICE === 'desktop' ? 'desktop' : 'mobile';

module.exports = {
  ci: {
    collect: {
      url: [new URL('/', origin).href],
      ...(!process.env.PORTFOLIO_TEST_URL && {
        startServerCommand: 'npm start -- --hostname 127.0.0.1 --port 3218',
        startServerReadyPattern: 'Ready in',
      }),
      numberOfRuns: 3,
      settings: {
        ...(device === 'desktop' && { preset: 'desktop' }),
        chromeFlags: '--no-sandbox',
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 1 }],
        'categories:seo': ['error', { minScore: 1 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2000 }],
        'first-contentful-paint': ['error', { maxNumericValue: 1500 }],
        'total-blocking-time': ['error', { maxNumericValue: 100 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0 }],
        'total-byte-weight': ['warn', { maxNumericValue: 600000 }],
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: `./lighthouse-reports/${device}`,
    },
  },
};
