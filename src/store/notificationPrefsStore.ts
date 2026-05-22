import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { syncLocalReminderSchedules } from '@/notifications/scheduleLocal';

const storage = createJSONStorage(() => AsyncStorage);

type NotificationPrefsState = {
  weeklyScanReminder: boolean;
  eveningRoutineReminder: boolean;
  setWeeklyScanReminder: (value: boolean) => Promise<void>;
  setEveningRoutineReminder: (value: boolean) => Promise<void>;
  /** Re-apply OS schedules from persisted prefs (e.g. after cold start). */
  reapplySchedules: () => Promise<void>;
};

async function syncFromState(get: () => NotificationPrefsState) {
  const { weeklyScanReminder, eveningRoutineReminder } = get();
  await syncLocalReminderSchedules({
    weeklyScan: weeklyScanReminder,
    eveningRoutine: eveningRoutineReminder,
  });
}

export const useNotificationPrefsStore = create<NotificationPrefsState>()(
  persist(
    (set, get) => ({
      weeklyScanReminder: false,
      eveningRoutineReminder: false,

      setWeeklyScanReminder: async (value) => {
        set({ weeklyScanReminder: value });
        await syncFromState(get);
      },

      setEveningRoutineReminder: async (value) => {
        set({ eveningRoutineReminder: value });
        await syncFromState(get);
      },

      reapplySchedules: async () => {
        await syncFromState(get);
      },
    }),
    {
      name: 'skin-notification-prefs-v1',
      storage,
      partialize: (s) => ({
        weeklyScanReminder: s.weeklyScanReminder,
        eveningRoutineReminder: s.eveningRoutineReminder,
      }),
      onRehydrateStorage: () => (state, error) => {
        if (error || !state) return;
        void syncLocalReminderSchedules({
          weeklyScan: state.weeklyScanReminder,
          eveningRoutine: state.eveningRoutineReminder,
        });
      },
    },
  ),
);
