import { synchronize, SyncPullArgs, SyncPushArgs } from '@nozbe/watermelondb/sync'
import { database } from './../Database/database';

interface SyncResponse {
      changes: Record<string, any>
      timestamp: number
}
let isSyncing = false;

export const syncWatermelon = async (): Promise<void> => {
      if (isSyncing) {
            console.log("⏳ Sync skipped: already in progress...");
            return;
      }

      isSyncing = true;

      try {
            await synchronize({
                  database,
                  pullChanges: async ({ lastPulledAt }: SyncPullArgs) => {
                        const res = await fetch(`http://127.0.0.1:3000/sync/pull?lastPulledAt=${lastPulledAt}`);
                        const data: SyncResponse = await res.json();
                        return { changes: data.changes, timestamp: data.timestamp };
                  },

                  pushChanges: async ({ changes }: SyncPushArgs) => {
                        await fetch("http://127.0.0.1:3000/sync/push", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify(changes),
                        });
                  },
            });

            console.log("✔ Sync finished");
      } catch (error) {
            console.error("❌ Sync failed:", error);
      } finally {
            isSyncing = false;
      }
};
