/** @type {import('next').NextConfig} */

// Without both keys every TMDB call 401s. Fail Vercel builds outright;
// locally, say so up front instead of leaving a 500 on every detail page.
// (Next loads .env* files before reading this config.)
if (!(process.env.TMDB_API_KEY && process.env.NEXT_PUBLIC_TMDB_API_KEY)) {
  if (process.env.VERCEL) {
    throw new Error("Set TMDB_API_KEY and NEXT_PUBLIC_TMDB_API_KEY in the Vercel project (Production and Preview)");
  }
  console.warn("warn  - TMDB_API_KEY and NEXT_PUBLIC_TMDB_API_KEY are not set: copy .env.example to .env.local and add your TMDB key");
}

module.exports = {
  reactStrictMode: false,
  images : {
    domains : ['image.tmdb.org','upload.wikimedia.org'],
  },
  // Personal site: keep it out of search engines (robots.txt also disallows everything)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
}
