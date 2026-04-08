import { SynapseContainer as Container } from './injector/container';
import { ModuleMetadata } from '../common/decorators/module.decorator';

/**
 * 依赖树扫描器
 */
export class Scanner {
  private container: Container;

  constructor(container: Container) {
    this.container = container;
  }

  /**
   * 扫描并注册模块
   */
  scan(modules: any[]): void {
    for (const module of modules) {
      this.scanModule(module);
    }
  }

  /**
   * 扫描单个模块
   */
  private scanModule(module: any): void {
    const options: ModuleMetadata = Reflect.getMetadata('module:options', module) || {};
    
    // 注册 providers
    if (options.providers) {
      for (const provider of options.providers) {
        if (!this.container.has(provider)) {
          this.container.register(provider, undefined);
        }
      }
    }
  }

  /**
   * 收集模块的所有 providers
   */
  collectProviders(module: any): any[] {
    const options: ModuleMetadata = Reflect.getMetadata('module:options', module) || {};
    return options.providers || [];
  }
}
