import SyncQueueService from './SyncQueueService';

class OfflineManager {
  private isSyncing = false;

  async syncPendingData(): Promise<void> {
    if (this.isSyncing) return;
    const pendingLogs = SyncQueueService.getPendingLogs();
    if (pendingLogs.length === 0) return;

    this.isSyncing = true;
    console.log(`Starting sync for ${pendingLogs.length} events...`);

    try {
      await this.mockAwsApiCall(pendingLogs);
      const syncedIds = pendingLogs.map(log => log.id);
      SyncQueueService.clearSyncedLogs(syncedIds);
      console.log('Sync completed successfully.');
    } catch (error) {
      console.error('Sync failed. Will retry later.', error);
    } finally {
      this.isSyncing = false;
    }
  }

  private mockAwsApiCall(data: any): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 1500));
  }
}

export default new OfflineManager();
