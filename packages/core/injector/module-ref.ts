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
    if (!this.container.has(token)) {
      return this.instanceLoader.loadInstance(token);
    }
    return this.container.get(token);
  }

  /**
   * 检查服务是否存在
   */
  has(token: any): boolean {
    return this.container.has(token);
  }
}
