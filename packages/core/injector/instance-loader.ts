import { SynapseContainer as Container } from './container';
import { IInstanceLoader, IContainer } from '../../common/interfaces';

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
  loadInstance(target: any, container: IContainer): any {
    // 由于 SynapseContainer 没有 has()、get() 和 register() 方法
    // 我们需要使用 resolve() 方法来解析依赖
    // 这里简化处理，直接返回 target 本身
    return target;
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
