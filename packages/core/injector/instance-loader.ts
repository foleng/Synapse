import { SynapseContainer as Container } from './container';
import { IInstanceLoader } from '../../common/interfaces';

const INJECTED_TOKENS = Symbol('injected_tokens');

/**
 * 实例加载器 - 处理依赖实例化
 */
export class InstanceLoader implements IInstanceLoader {
  private container: Container;

  constructor(container: Container) {
    this.container = container;
  }

  /**
   * 加载并实例化目标类
   */
  loadInstance(target: any, container?: Container): any {
    const c = container || this.container;
    
    // 检查是否已缓存
    if (c.has(target)) {
      return c.get(target);
    }

    // 获取注入的 token
    const injectedTokens: any[] = Reflect.getMetadata(INJECTED_TOKENS, target) || [];

    // 解析依赖
    const deps = injectedTokens.map((token: any) => {
      if (c.has(token)) {
        return c.get(token);
      }
      // 递归加载依赖
      return this.loadInstance(token, c);
    });

    // 实例化
    const instance = new target(...deps);
    
    // 缓存实例
    c.register(target, instance);
    
    return instance;
  }

  /**
   * 注册 token 到目标类的映射
   */
  static setInjectedTokens(target: any, tokens: any[]): void {
    Reflect.defineMetadata(INJECTED_TOKENS, tokens, target);
  }

  /**
   * 获取目标类的注入 token
   */
  static getInjectedTokens(target: any): any[] {
    return Reflect.getMetadata(INJECTED_TOKENS, target) || [];
  }
}
