import { Injectable } from 'e:/me/Synapse/packages/common';

@Injectable()
export class DatabaseService {
  private data: Map<string, any> = new Map();

  set(key: string, value: any) {
    this.data.set(key, value);
  }

  get(key: string) {
    return this.data.get(key);
  }

  delete(key: string) {
    return this.data.delete(key);
  }

  clear() {
    this.data.clear();
  }

  has(key: string) {
    return this.data.has(key);
  }

  size() {
    return this.data.size;
  }
}