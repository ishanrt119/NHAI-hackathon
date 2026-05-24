import { storage } from './LocalDatabaseService';

export interface SyncLog {
  id: string;
  userId: string;
  timestamp: number;
  type: 'AUTH_SUCCESS' | 'AUTH_FAILED' | 'ENROLLMENT';
  confidence?: number;
  synced: boolean;
}

class SyncQueueService {
  private readonly SYNC_QUEUE_KEY = 'sync_queue';

  logEvent(log: Omit<SyncLog, 'id' | 'timestamp' | 'synced'>): void {
    try {
      const logs = this.getPendingLogs();
      logs.push({ ...log, id: Math.random().toString(36).substr(2, 9), timestamp: Date.now(), synced: false });
      storage.set(this.SYNC_QUEUE_KEY, JSON.stringify(logs));
    } catch (e) {
      console.error('Failed to queue sync log:', e);
    }
  }

  getPendingLogs(): SyncLog[] {
    try {
      const logsJson = storage.getString(this.SYNC_QUEUE_KEY);
      return logsJson ? JSON.parse(logsJson) : [];
    } catch (e) { return []; }
  }

  clearSyncedLogs(syncedIds: string[]): void {
    let logs = this.getPendingLogs().filter(log => !syncedIds.includes(log.id));
    storage.set(this.SYNC_QUEUE_KEY, JSON.stringify(logs));
  }
}

export default new SyncQueueService();
