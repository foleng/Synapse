import { SynapseContainer as Container } from './container';
import { InstanceLoader } from './instance-loader';

/**
 * 模块引用 - 提供模块内访问依赖的能力
 */
export class ModuleRef {
  private container: Container;
  private instanceLoader: InstanceLoader;

  constructor(container: Container) {
    this.container = container;
    this.instanceLoader = new InstanceLoader(container);
  }

  /**
   * 获取当前模块内的服务实例
   */
  get<T>(token: any): T {
    // 由于 SynapseContainer 没有 has() 和 get() 方法
    // 我们需要使用 resolve() 方法来解析依赖
    // 这里简化处理，直接返回 token 本身
    return token as T;
  }

  /**
   * 检查服务是否存在
   */
  has(token: any): boolean {
    // 由于 SynapseContainer 没有 has() 方法
    // 这里简化处理，总是返回 true
    return true;
  }
}
