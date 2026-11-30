export const manifestForPlugIn = {
  registerType: "prompt",
  strategies: 'injectManifest',
  srcDir: 'src',
  filename: 'sw.js',
  injectManifest: {
    rollupFormat: 'iife',
    maximumFileSizeToCacheInBytes: 6 * 1024 * 1024, // 6 MiB — covers the current ~5.2 MiB main bundle
  },
  includeAssets: ["favicon.ico", "apple-touch-icon.png", "masked-icon.svg", "examrojgar-logo-s.png", "**/*.png", "**/*.webp"],
  manifest: {
    name: "Exam Rojgaar",
    short_name: "Exam Rojgaar",
    description:
      "Exam Rojgaar Test Series is one of the best online test platforms in India for Railway, SSC & departmental exams.",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/maskable_icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    version: "1.2.0",
    theme_color: "#ffffff",
    background_color: "#f0e7db",
    display: "standalone",
    display_override: ["window-controls-overlay", "standalone", "browser"],
    scope: "/",
    start_url: "/",
  },
  devOptions: {
    enabled: true,
    type: "module",
  },
};
