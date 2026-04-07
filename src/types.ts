export interface DataRecord {
  id: string;
  timestamp: string;
  category: string;
  value: number;
  user: string;
  email: string;
  status: 'active' | 'pending' | 'archived';
}

export interface UserSettings {
  theme: 'dark' | 'light';
  privacyMode: boolean;
  notifications: boolean;
}

export interface Insight {
  id: string;
  title: string;
  content: string;
  type: 'trend' | 'anomaly' | 'forecast';
  createdAt: string;
}
