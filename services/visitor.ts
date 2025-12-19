import { VisitLog } from '../types';

/**
 * Generates a simplistic UUID v4
 */
export const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

/**
 * Detects device type based on User Agent
 */
export const getDeviceType = (): VisitLog['deviceType'] => {
  const ua = navigator.userAgent;
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return 'tablet';
  }
  if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
    return 'mobile';
  }
  return 'desktop';
};

/**
 * Prepares the payload for the visit
 */
export const prepareVisitPayload = (): VisitLog => {
  return {
    id: window.location.hostname,
    timestamp: new Date().toISOString(),
    deviceType: getDeviceType(),
    userAgent: navigator.userAgent,
  };
};

/**
 * Logs the visit to the backend API
 */
export const logVisitToApi = async (payload: VisitLog): Promise<number | null> => {
  try {
    const response = await fetch('/api/logVisit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.warn('API call failed', response.statusText);
      return null;
    }

    const data = await response.json();
    return data.totalVisits || 0;
  } catch (error) {
    console.error('Failed to log visit:', error);
    return null;
  }
};
