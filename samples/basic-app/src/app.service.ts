import { Injectable } from '../../../packages/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Synapse! This is a professional response.';
  }
}