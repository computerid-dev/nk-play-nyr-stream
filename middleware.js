// Proxy server: setiap request dicek dulu sebelum halaman atau file dikirim.
// Host tidak dikenal -> dilempar ke /tidak-resmi dan tertahan di sana.
const ALLOWED_HOSTS = ["nk-play-nyr-stream.vercel.app"];
const BLOCKED_PAGE = "/tidak-resmi";

export default function middleware(request) {
  const host = (request.headers.get("host") || "").split(":")[0];
  const { pathname } = new URL(request.url);

  const isBlockedPage = pathname === BLOCKED_PAGE || pathname === BLOCKED_PAGE + ".html";
  if (ALLOWED_HOSTS.includes(host) || isBlockedPage) {
    return new Response(null, { headers: { "x-middleware-next": "1" } });
  }
  if (pathname.startsWith("/api/")) {
    return new Response(JSON.stringify({ error: "link tidak resmi! Tidak dapat dibuka!" }), {
      status: 403,
      headers: { "content-type": "application/json" }
    });
  }
  return new Response(null, { status: 302, headers: { Location: BLOCKED_PAGE } });
}
