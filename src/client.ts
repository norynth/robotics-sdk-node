import { ofetch } from 'ofetch';
import type { ClientOptions, Fleet, Robot, Telemetry, Command } from './types';

const DEFAULT_BASE_URL = 'https://api.robotics.norynth.com/v1';

export class NorynthRobotics {
  private client: ReturnType<typeof ofetch>;

  constructor(opts: ClientOptions) {
    const baseURL = opts.baseURL || DEFAULT_BASE_URL;
    this.client = ofetch.create({
      baseURL,
      headers: {
        Authorization: `Bearer ${opts.apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'norynth-robotics-node/0.1.0',
      },
    });
  }

  fleet = {
    list: async (): Promise<Robot[]> => {
      const res = await this.client<{ data: Robot[] }>('/fleet');
      return res.data;
    },
    get: async (robotId: string): Promise<Robot> => {
      const res = await this.client<{ data: Robot }>(`/fleet/${robotId}`);
      return res.data;
    },
  };

  telemetry = {
    get: async (robotId: string): Promise<Telemetry> => {
      const res = await this.client<{ data: Telemetry }>(`/telemetry/${robotId}`);
      return res.data;
    },
  };

  robot = {
    command: async (robotId: string, command: string): Promise<void> => {
      await this.client(`/robots/${robotId}/command`, {
        method: 'POST',
        body: { command },
      });
    },
  };
}
