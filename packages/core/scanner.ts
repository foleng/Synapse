import { SynapseContainer as Container } from './injector/container'
import { ModuleMetadata } from '../common/decorators/module.decorator'
import { METADATA_KEYS } from '../common/constants'

/**
 * 依赖树扫描器
 */
export class SynapseScanner {
  private container: Container

  constructor(container: Container) {
    this.container = container
  }

  /**
   * 递归扫描模块树
   */
  scan(metatype: any) {
    const synapseModule = this.container.addModule(metatype)

    const imports = Reflect.getMetadata(METADATA_KEYS.IMPORTS, metatype) || []
    imports.forEach((imp: any) => {
      const subModule = this.scan(imp)
      synapseModule.addImport(subModule)
    })

    const exports = Reflect.getMetadata(METADATA_KEYS.EXPORTS, metatype) || []
    exports.forEach((exp: any) => synapseModule.addExport(exp))

    return synapseModule
  }

  /**
   * 扫描单个模块
   */
  private scanModule(module: any): void {
    const options: ModuleMetadata =
      Reflect.getMetadata('module:options', module) || {}

    // 注册 providers
    if (options.providers) {
      for (const provider of options.providers) {
        // SynapseContainer 没有 has() 和 register() 方法
        // 这些方法已经被整合到 resolve() 方法中
      }
    }
  }

  /**
   * 收集模块的所有 providers
   */
  collectProviders(module: any): any[] {
    const options: ModuleMetadata =
      Reflect.getMetadata('module:options', module) || {}
    return options.providers || []
  }
}
