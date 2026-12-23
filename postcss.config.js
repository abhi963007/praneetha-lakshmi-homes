import purgecssPlugin from "@fullhuman/postcss-purgecss";

const purgecss = purgecssPlugin.default ?? purgecssPlugin;

// The Era kit CSS (src/styles/kit.css, theme.css) is a precompiled Tailwind
// build for the whole template library. In production builds we strip every
// class the site never uses. Class names are matched as whole tokens, so
// arbitrary-value utilities like `text-[length:var(--text-h1)]` are kept.
export default (ctx) => ({
  plugins:
    ctx.env === "production"
      ? [
          purgecss({
            content: ["./index.html", "./src/**/*.{js,jsx}"],
            defaultExtractor: (content) => content.match(/[^\s"'`<>={}]+/g) || [],
            safelist: {
              standard: [/^lenis/, /^html$/, /^body$/, /data-/, /^ip-/, /^is-/, /^pill-nav/, /^ab-nav/, /^hero-/, /^ab-cta/, /^mp2-/, /^cr-/, /^cp-/, /^as-/, /^pd-/],
              greedy: [/data-nav-tone/, /data-pattern/, /data-button/, /data-card/],
            },
            variables: false,
            keyframes: false,
            fontFace: false,
          }),
        ]
      : [],
});
