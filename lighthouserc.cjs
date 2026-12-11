module.exports = {
  ci: {
    collect: {
      url: ["http://127.0.0.1:3237"],
      startServerCommand: "npm start -- --hostname 127.0.0.1 --port 3237",
      startServerReadyPattern: "Ready in",
      numberOfRuns: 3,
      settings: {
        ...(process.env.LHCI_DEVICE === "desktop" ? { preset: "desktop" } : {}),
        chromeFlags: "--no-sandbox",
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.95 }],
        "categories:accessibility": ["error", { minScore: 1 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 1800 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.02 }],
        "total-blocking-time": ["error", { maxNumericValue: 150 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: "lighthouse-reports/" + (process.env.LHCI_DEVICE || "mobile"),
    },
  },
};
