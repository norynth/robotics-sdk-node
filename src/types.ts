export interface ClientOptions {
  apiKey: string;
  baseURL?: string;
}

export interface Robot {
  id: string;
  name: string;
  model: string;
  status: 'ACTIVE' | 'CHARGING' | 'MISSION' | 'STANDBY' | 'OFFLINE';
  battery: number;
  position: Position;
  lastSeen: string;
}

export interface Position {
  lat: number;
  lng: number;
  alt: number;
}

export interface Telemetry {
  robotId: string;
  battery: number;
  signal: number;
  altitude: number;
  speed: number;
  temperature: number;
  position: Position;
  timestamp: string;
  status: string;
}

export interface Fleet {
  robots: Robot[];
  total: number;
  online: number;
  charging: number;
  mission: number;
}

export interface Command {
  id: string;
  robotId: string;
  command: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
  createdAt: string;
  completedAt?: string;
}
