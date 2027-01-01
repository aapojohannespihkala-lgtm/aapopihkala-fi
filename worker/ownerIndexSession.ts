// The existing Movies owner-only Access application is the identity authority.
// The scoped HttpOnly cookie contains the already-signed application token, not a new identity.
// Issue it only after verifyMoviesOwner has accepted the assertion on an Access-protected GET.
export const OWNER_INDEX_COOKIE = '__Secure-aapo_index';
export const OWNER_INDEX_LOGIN = '/current/movies/manage/index-login';
export const OWNER_INDEX_ORIGIN = 'https://aapopihkala.fi';
const TOKEN_FORMAT = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
const validTokenShape = (value: string) => value.length <= 3500 && TOKEN_FORMAT.test(value);
export const isOwnerIndexHost = (request: Request) => new URL(request.url).origin === OWNER_INDEX_ORIGIN;

export function ownerIndexTokens(request: Request): string[] {
  const values = (request.headers.get('cookie') ?? '').split(';');
  const dedicated: string[] = [], access: string[] = [];
  for (const part of values) {
    const eq = part.indexOf('=');
    if (eq < 0) continue;
    const name = part.slice(0, eq).trim();
    if (name !== OWNER_INDEX_COOKIE && name !== 'CF_Authorization') continue;
    const value = part.slice(eq + 1).trim();
    if (!validTokenShape(value)) continue;
    (name === OWNER_INDEX_COOKIE ? dedicated : access).push(value);
  }
  return [...new Set([...dedicated, ...access])].slice(0, 4);
}

export function verifiedOwnerIndexCookie(request: Request, now = Math.floor(Date.now()/1000)): string | null {
  if (request.method !== 'GET' || !isOwnerIndexHost(request)) return null;
  const token = request.headers.get('cf-access-jwt-assertion') ?? '';
  if (!validTokenShape(token)) return null;
  try {
    const encoded = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const claims = JSON.parse(atob(encoded)) as {exp?: number};
    if (!Number.isSafeInteger(claims.exp)) return null;
    const maxAge = Math.min(8 * 60 * 60, (claims.exp as number) - now);
    if (maxAge <= 0) return null;
    // Host-only, restricted to the index and its descendants. No JS-readable credential.
    return `${OWNER_INDEX_COOKIE}=${token}; Path=/index; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
  } catch {
    return null;
  }
}
