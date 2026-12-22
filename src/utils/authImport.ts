import { normalizeAuthToken, stripWrappingQuotes } from "./http";

export interface ParsedAuth {
  token?: string;
  ssdk?: string;
  uudid?: string;
}

export interface CompleteAuth {
  token: string;
  ssdk: string;
  uudid: string;
}

const KEY_ALIASES: Record<string, keyof ParsedAuth> = {
  token: "token",
  authorization: "token",
  ssdk: "ssdk",
  "x-device-key": "ssdk",
  devicekey: "ssdk",
  uudid: "uudid",
  "x-device-id": "uudid",
  deviceid: "uudid",
};

const normalizeField = (field: keyof ParsedAuth, rawValue: string): string => {
  const cleaned = rawValue.trim().replace(/,\s*$/, "");
  if (field === "token") {
    return normalizeAuthToken(cleaned);
  }
  return stripWrappingQuotes(cleaned);
};

export const parseAuthFromHash = (hash: string): CompleteAuth | null => {
  const trimmed = hash.trim().replace(/^#/, "");
  if (!trimmed) return null;

  if (trimmed.startsWith("auth=")) {
    const encoded = trimmed.slice(5);
    try {
      const parsed = JSON.parse(decodeURIComponent(encoded)) as Record<
        string,
        unknown
      >;
      const token =
        typeof parsed.token === "string"
          ? normalizeAuthToken(parsed.token)
          : "";
      const ssdk =
        typeof parsed.ssdk === "string"
          ? stripWrappingQuotes(parsed.ssdk)
          : "";
      const uudid =
        typeof parsed.uudid === "string"
          ? stripWrappingQuotes(parsed.uudid)
          : "";
      if (token && ssdk && uudid) {
        return { token, ssdk, uudid };
      }
    } catch {
      return null;
    }
    return null;
  }

  const params = new URLSearchParams(trimmed);
  const token = normalizeAuthToken(params.get("token") || "");
  const ssdk = stripWrappingQuotes(
    params.get("ssdk") || params.get("x-device-key") || ""
  );
  const uudid = stripWrappingQuotes(
    params.get("uudid") || params.get("x-device-id") || ""
  );
  if (token && ssdk && uudid) {
    return { token, ssdk, uudid };
  }

  return null;
};

export const parseBulkAuthText = (raw: string): ParsedAuth => {
  const trimmed = raw.trim();
  if (!trimmed) return {};

  const hashIndex = trimmed.indexOf("#auth=");
  if (hashIndex !== -1) {
    const fromHash = parseAuthFromHash(trimmed.slice(hashIndex));
    if (fromHash) return fromHash;
  } else if (trimmed.startsWith("auth=")) {
    const fromHash = parseAuthFromHash(`#${trimmed}`);
    if (fromHash) return fromHash;
  }

  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    try {
      const obj = JSON.parse(trimmed) as Record<string, unknown>;
      const result: ParsedAuth = {};
      for (const [key, value] of Object.entries(obj)) {
        const mapped = KEY_ALIASES[key.toLowerCase()];
        if (mapped && typeof value === "string" && value.trim()) {
          result[mapped] = normalizeField(mapped, value);
        }
      }
      if (result.token || result.ssdk || result.uudid) {
        return result;
      }
    } catch {
      // Fall through to line-by-line parsing.
    }
  }

  const result: ParsedAuth = {};
  const lines = trimmed.split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(
      /^\s*["']?(token|authorization|ssdk|x-device-key|uudid|x-device-id)["']?\s*(?:\t|[:=]\s*|\s+)(.+?)\s*$/i
    );
    if (!match) continue;
    const mapped = KEY_ALIASES[match[1].toLowerCase()];
    if (!mapped) continue;
    const normalized = normalizeField(mapped, match[2]);
    if (normalized) {
      result[mapped] = normalized;
    }
  }

  if (result.token || result.ssdk || result.uudid) {
    return result;
  }

  if (trimmed.includes("=") && trimmed.includes("&")) {
    const fromParams = parseAuthFromHash(trimmed);
    if (fromParams) return fromParams;
  }

  return {};
};

export const buildBookmarkletHref = (targetOrigin: string): string => {
  const cleanOrigin = targetOrigin.replace(/\/+$/, "");
  const script =
    `(function(){` +
    `if(!/railway\\.gov\\.bd$/i.test(location.hostname)){` +
    `alert('Open eticket.railway.gov.bd and log in first, then click this bookmark.');return;` +
    `}` +
    `var t=localStorage.getItem('token'),s=localStorage.getItem('ssdk'),u=localStorage.getItem('uudid');` +
    `if(!t||!s||!u){` +
    `alert('Please log in to eticket.railway.gov.bd first (token/ssdk/uudid not found).');return;` +
    `}` +
    `var dest=${JSON.stringify(`${cleanOrigin}/#auth=`)}+encodeURIComponent(JSON.stringify({token:t,ssdk:s,uudid:u}));` +
    `var w=window.open(dest,'_blank');` +
    `if(!w)location.href=dest;` +
    `})();`;

  return `javascript:${script}`;
};
