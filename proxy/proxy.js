const ALLOWED_HOSTS = ["nk-play-nyr-stream.vercel.app"];

function extractHost(value) {
  if (!value) return "";
  try { return new URL(value).hostname; } catch { return ""; }
}

function isAllowedRequest(req) {
  const originHost = extractHost(req.headers.origin);
  const refererHost = extractHost(req.headers.referer);
  const requestHost = (req.headers.host || "").split(":")[0];
  return ALLOWED_HOSTS.includes(originHost || refererHost || requestHost);
}

function withProxyGuard(handler) {
  return async (req, res) => {
    if (!isAllowedRequest(req)) {
      res.status(403).json({ error: "link tidak resmi! Tidak dapat dibuka!" });
      return;
    }
    return handler(req, res);
  };
}

module.exports = { withProxyGuard, isAllowedRequest };
