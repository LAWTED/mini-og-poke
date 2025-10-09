import { OGCardData } from '../../types/email';

// Global store that persists across modules
declare global {
  var emailStore: Map<string, OGCardData> | undefined;
}

// Initialize global store
const globalEmailStore = globalThis.emailStore ?? new Map<string, OGCardData>();

if (process.env.NODE_ENV !== 'production') {
  globalThis.emailStore = globalEmailStore;
}

export function generateEmailId(subject: string, senderEmail: string): string {
  // Create a simple hash-like ID based on subject and sender
  const baseString = `${subject}-${senderEmail}-${Date.now()}`;
  return btoa(baseString)
    .replace(/[+/=]/g, '')
    .substring(0, 12)
    .toLowerCase();
}

export function storeEmail(id: string, emailData: OGCardData): void {
  globalEmailStore.set(id, emailData);
}

export function getEmail(id: string): OGCardData | null {
  return globalEmailStore.get(id) || null;
}

export function getAllEmails(): { id: string; data: OGCardData }[] {
  return Array.from(globalEmailStore.entries()).map(([id, data]) => ({ id, data }));
}

export function deleteEmail(id: string): boolean {
  return globalEmailStore.delete(id);
}