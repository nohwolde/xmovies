/** @type {import('next').NextConfig} */

// Fail Vercel builds instead of shipping a site whose TMDB calls all 401
if (process.env.VERCEL && !(process.env.TMDB_API_KEY && process.env.NEXT_PUBLIC_TMDB_API_KEY)) {
  throw new Error("Set TMDB_API_KEY and NEXT_PUBLIC_TMDB_API_KEY in the Vercel project (Production and Preview)");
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
