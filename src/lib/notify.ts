import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { DEMO_SPEED, stageMessage, stages, type Order } from './order';

// While the app is open, UpdateBanner shows the same updates, so the phone stays quiet.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: false, shouldShowList: false, shouldPlaySound: false, shouldSetBadge: false,
  }),
});

/**
 * Schedules a phone notification for every delivery update of this order.
 * With a real delivery service, send these from your server as push notifications.
 */
export async function scheduleOrderUpdates(order: Order) {
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('orders', {
        name: 'Order updates', importance: Notifications.AndroidImportance.HIGH,
      });
    }
    const { granted } = await Notifications.requestPermissionsAsync();
    if (!granted) return;
    for (const s of stages) {
      const due = order.placedAt + (s.at * 60000) / DEMO_SPEED;
      const seconds = Math.round((due - Date.now()) / 1000);
      if (seconds < 1) continue;
      await Notifications.scheduleNotificationAsync({
        content: { title: s.title, body: stageMessage(s.key, order), data: { orderId: order.id } },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds, channelId: 'orders' },
      });
    }
  } catch (e) {
    // The order is already placed; the tracking screen still shows every update.
    console.warn('Could not schedule order notifications', e);
  }
}

export async function cancelOrderUpdates() {
  await Notifications.cancelAllScheduledNotificationsAsync().catch(() => {});
}
