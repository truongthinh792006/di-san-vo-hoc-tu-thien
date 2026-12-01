import initialData from '../data/initialHeritageData.json';
import { HeritageDatabase } from '../types/heritage';

const STORAGE_KEY = 'tuthien_heritage_db_v1';
const ADMIN_HASH_KEY = 'tuthien_admin_pass_hash_v1';
const ADMIN_SESSION_KEY = 'tuthien_admin_session_v1';

/**
 * Giao diện trừu tượng cho tầng lưu trữ dữ liệu.
 * Phiên bản 1.0 sử dụng Static JSON + LocalStorage để vận hành miễn phí trên GitHub Pages.
 * Có thể thay thế bằng Supabase / Firebase / GitHub API Adapter ở các phiên bản sau.
 */
export interface HeritageStorageAdapter {
  load(): HeritageDatabase;
  save(db: HeritageDatabase): void;
  reset(): HeritageDatabase;
  exportJson(db: HeritageDatabase): string;
  importJson(rawJson: string): HeritageDatabase;
}

export class StaticLocalStorageAdapter implements HeritageStorageAdapter {
  load(): HeritageDatabase {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return initialData as HeritageDatabase;
      }
      const parsed = JSON.parse(raw) as HeritageDatabase;
      if (!parsed || !Array.isArray(parsed.timeline) || !Array.isArray(parsed.sources)) {
        return initialData as HeritageDatabase;
      }
      return parsed;
    } catch {
      return initialData as HeritageDatabase;
    }
  }

  save(db: HeritageDatabase): void {
    const updated: HeritageDatabase = {
      ...db,
      lastUpdated: new Date().toISOString().slice(0, 10),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  reset(): HeritageDatabase {
    localStorage.removeItem(STORAGE_KEY);
    return initialData as HeritageDatabase;
  }

  exportJson(db: HeritageDatabase): string {
    return JSON.stringify(db, null, 2);
  }

  importJson(rawJson: string): HeritageDatabase {
    const parsed = JSON.parse(rawJson) as HeritageDatabase;
    const requiredKeys: (keyof HeritageDatabase)[] = [
      'sources',
      'timeline',
      'dojoStories',
      'martialHeritage',
      'disciples',
      'gallery',
      'articles',
      'submissions',
    ];
    for (const key of requiredKeys) {
      if (!Array.isArray(parsed[key])) {
        throw new Error(`Tệp sao lưu thiếu hoặc sai định dạng trường "${key}".`);
      }
    }
    this.save(parsed);
    return parsed;
  }
}

export const storageAdapter: HeritageStorageAdapter = new StaticLocalStorageAdapter();

/**
 * Băm mật khẩu bằng Web Crypto API (SHA-256).
 * Không lưu bất kỳ mật khẩu hoặc khóa bí mật nào trong mã nguồn JS.
 */
export async function sha256Hex(input: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function hasConfiguredAdminPassphrase(): boolean {
  return Boolean(localStorage.getItem(ADMIN_HASH_KEY));
}

export async function setupAdminPassphrase(passphrase: string): Promise<void> {
  if (passphrase.trim().length < 8) {
    throw new Error('Cụm mật khẩu quản trị phải có ít nhất 8 ký tự.');
  }
  const hash = await sha256Hex(passphrase);
  localStorage.setItem(ADMIN_HASH_KEY, hash);
  sessionStorage.setItem(ADMIN_SESSION_KEY, hash);
}

export async function verifyAdminPassphrase(passphrase: string): Promise<boolean> {
  const storedHash = localStorage.getItem(ADMIN_HASH_KEY);
  if (!storedHash) return false;
  const inputHash = await sha256Hex(passphrase);
  if (inputHash === storedHash) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, inputHash);
    return true;
  }
  return false;
}

export function isAdminAuthenticated(): boolean {
  const storedHash = localStorage.getItem(ADMIN_HASH_KEY);
  const sessionHash = sessionStorage.getItem(ADMIN_SESSION_KEY);
  return Boolean(storedHash && sessionHash && storedHash === sessionHash);
}

export function logoutAdmin(): void {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}
