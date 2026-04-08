import { METADATA_KEYS } from '../../common/constants';

export class SynapseContainer {
  private readonly providers = new Map<any, any>();

  // 获取或创建实例 (递归 DI 核心)
  resolve<T>(target: any): T {
    if (this.providers.has(target)) {
      return this.providers.get(target);
    }

    // 获取构造函数参数类型
    const tokens: any[] = Reflect.getMetadata('design:paramtypes', target) || [];
    const injections = tokens.map(token => this.resolve(token));

    const instance = new target(...injections);
    this.providers.set(target, instance);
    return instance;
  }

  // 检查是否存在实例
  has(token: any): boolean {
    return this.providers.has(token);
  }

  // 获取实例
  get<T>(token: any): T {
    return this.providers.get(token);
  }

  // 注册实例
  register(token: any, instance: any): void {
    this.providers.set(token, instance);
  }

  // 获取可选实例
  getOptional<T>(token: any): T | undefined {
    return this.providers.get(token);
  }
}