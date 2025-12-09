export interface VisitLog {
  id: string; // UUID
  timestamp: string; // ISO String
  deviceType: 'mobile' | 'desktop' | 'tablet';
  userAgent: string;
}

export interface ApiResponse {
  success: boolean;
  totalVisits: number;
  message?: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
  subLabel?: string;
}
