import { WebsimSocket } from '@websim/websim-socket';

let roomInstance = null;

function createRoom() {
  if (roomInstance) return roomInstance;
  roomInstance = new WebsimSocket();
  return roomInstance;
}

export const room = createRoom();

export async function retryOperation(operation, maxRetries = 3, baseDelay = 500, timeout = 8000) {
  let lastError;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const result = await Promise.race([
        operation(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Operation timeout')), timeout))
      ]);
      return result;
    } catch (error) {
      lastError = error;
      console.warn(`Operation failed (attempt ${attempt}/${maxRetries}):`, error.message);
      if (attempt === maxRetries) throw lastError;
      const delay = baseDelay * Math.pow(1.5, attempt - 1) + Math.random() * 100;
      await new Promise(resolve => setTimeout(resolve, Math.min(delay, 3000)));
    }
  }
  throw lastError;
}

export function getGradeFromJoinDate(joinDateIso) {
  if (!joinDateIso) return null;
  const date = new Date(joinDateIso);
  const sept2 = new Date('2024-09-02T23:59:59.999Z');
  const sept3 = new Date('2024-09-03T00:00:00.000Z');
  const dec20 = new Date('2024-12-20T23:59:59.999Z');
  const dec21 = new Date('2024-12-21T00:00:00.000Z');
  const mar7 = new Date('2025-03-07T23:59:59.999Z');
  const mar8 = new Date('2025-03-08T00:00:00.000Z');
  const jun1 = new Date('2025-06-01T23:59:59.999Z');
  if (date <= sept2) return 'Senior';
  if (date >= sept3 && date <= dec20) return 'Junior';
  if (date >= dec21 && date <= mar7) return 'Sophomore';
  if (date >= mar8 && date <= jun1) return 'Freshman';
  return null;
}

export function isoToDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

