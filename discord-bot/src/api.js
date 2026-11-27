import { MACRO_PRODUCT } from './licenseProducts.js';
import { config } from "./config.js";

export function routeApiPath(path, product){
  // Keep existing guild/ticket storage so live ticket buttons and settings survive.
  if(path.startsWith("/v1/admin/discord/"))return path;
  const adminRoute = product === MACRO_PRODUCT ? "/v1/qt-macro-admin" : "/v1/qt-admin";
  if(path==="/v1/admin"||/^\/v1\/admin[/?]/.test(path))return adminRoute+path.slice("/v1/admin".length);
  return path;
}

export async function api(path, options = {}) {
  const {
    actor = "discord-bot",
    product,
    timeoutMs = 15000,
    headers: extraHeaders = {},
    ...fetchOptions
  } = options;

  const routedPath = routeApiPath(path, product);
  const response = await fetch(`${config.backendUrl}${routedPath}`, {
    ...fetchOptions,
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      "Content-Type": "application/json",
      "X-Admin-Key": config.backendAdminKey,
      "X-Admin-Actor": actor,
      ...extraHeaders
    }
  });

  const text = await response.text();
  let body = {};
  if (text) {
    try { body = JSON.parse(text); }
    catch { body = { message: text.slice(0, 500) }; }
  }
  if (!response.ok) {
    const missingQuiltedRoutes=response.status===404&&!body.code&&/^\/v1\/qt(?:-macro)?-admin[/?]/.test(routedPath);
    const error = new Error(missingQuiltedRoutes?(product===MACRO_PRODUCT?(path.includes("/website-keys/")?"Deploy backend 0.13.2 or newer for QT Ultimate Macro website keys.":"Deploy backend 0.13.0 or newer for QT Ultimate Macro keys."):path.includes('/website-keys/')?"Deploy Quilted Tweaks backend 0.10.0 first; its website-key routes are not available yet.":path.includes('/sales/')?"Deploy the updated Quilted Tweaks backend first; its sales/expense routes are not available yet.":path.endsWith("/force-update")?"Deploy Quilted Tweaks backend 0.8.2 first; its force-update route is not available yet.":"Deploy Quilted Tweaks backend 0.8.1 first; its licensing routes are not available yet."):body.message || `Backend returned HTTP ${response.status}`);
    error.code = missingQuiltedRoutes?"QT-BACKEND-UPDATE":body.code;
    error.status = response.status;
    throw error;
  }
  return body;
}
