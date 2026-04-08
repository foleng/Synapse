import { Injectable } from '@synapse/common';

@Injectable()
export class ConfigService {
  private config = {
    appName: 'Synapse App',
    version: '1.0.0',
    environment: 'development'
  };

  get(key: string): any {
    return this.config[key];
  }

  getAll() {
    return { ...this.config };
  }
}
