export const CLAN_TAG = "#2Q0U0R0VQ";
export const CLAN_NAME = "KETUVAT TEAM";

export const COC_API_BASE_URL = "https://api.clashofclans.com/v1";

export function encodeTag(tag: string) {
  return encodeURIComponent(tag.startsWith("#") ? tag : `#${tag}`);
}

/**
 * Endpoints of the official API that each dashboard section will use once
 * integration is enabled. Requests require `Authorization: Bearer <COC_API_TOKEN>`
 * from a server environment with a whitelisted IP.
 */
export const COC_ENDPOINTS = {
  clan: (tag: string) => `/clans/${encodeTag(tag)}`,
  members: (tag: string) => `/clans/${encodeTag(tag)}/members`,
  currentWar: (tag: string) => `/clans/${encodeTag(tag)}/currentwar`,
  warLog: (tag: string) => `/clans/${encodeTag(tag)}/warlog`,
  cwlGroup: (tag: string) => `/clans/${encodeTag(tag)}/currentwar/leaguegroup`,
  cwlWar: (warTag: string) => `/clanwarleagues/wars/${encodeTag(warTag)}`,
  capitalRaids: (tag: string) => `/clans/${encodeTag(tag)}/capitalraidseasons`,
} as const;
