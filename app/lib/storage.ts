import { Profile } from "./extract";

const KEY = "ncharacter_state_v1";

export type StoredResult = { imageUrl?: string; error?: string };

export type StoredState = {
  description?: string;
  profile?: Profile;
  locked?: boolean;
  result?: StoredResult;
};

export function loadState(): StoredState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as StoredState) : null;
  } catch {
    return null;
  }
}

export function saveState(state: StoredState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // 忽略写入失败（隐私模式 / 超出配额）
  }
}
