import * as SecureStore from 'expo-secure-store';

const SOUND_KEY = 'nexchat_sound_enabled';

let soundEnabled = true;

export async function initSound() {
  try {
    const stored = await SecureStore.getItemAsync(SOUND_KEY);
    soundEnabled = stored !== null ? stored === 'true' : true;
  } catch (e) {
    soundEnabled = true;
  }
}

export function isSoundEnabled() {
  return soundEnabled;
}

export async function playNotificationSound() {
  if (!soundEnabled) return;
  // Audio alert skipped — no native audio dependency
}

export async function toggleSound() {
  soundEnabled = !soundEnabled;
  try {
    await SecureStore.setItemAsync(SOUND_KEY, String(soundEnabled));
  } catch (e) {}
  return soundEnabled;
}

export async function setSound(val) {
  soundEnabled = Boolean(val);
  try {
    await SecureStore.setItemAsync(SOUND_KEY, String(soundEnabled));
  } catch (e) {}
  return soundEnabled;
}
