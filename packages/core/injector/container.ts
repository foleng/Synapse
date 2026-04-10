import { METADATA_KEYS } from '../../common/constants'
import { SynapseModule } from './module'

export class SynapseContainer {
  // 记录所有已加载的模块：类名 -> 模块实例
  private readonly modules = new Map<any, SynapseModule>()

  // 1. 添加模块
  addModule(metatype: any) {
    if (!this.modules.has(metatype)) {
      this.modules.set(metatype, new SynapseModule(metatype))
    }
    return this.modules.get(metatype)!
  }

  getModules() {
    return this.modules
  }

  // 2. 核心逻辑：带作用域的解析
  // @param target 想要解析的类
  // @param scope 当前所在的模块上下文
  resolve<T>(target: any, scope: SynapseModule): T {
    // 1. 本地单例检查
    if (scope.providers.has(target)) return scope.providers.get(target)

    // 2. 跨模块导入检查
    const importedProvider = this.lookupImports<T>(target, scope);
    if (importedProvider) return importedProvider as T

    // 3. 实例化逻辑
    const tokens: any[] = Reflect.getMetadata('design:paramtypes', target) || []
    const injections = tokens.map((token) => this.resolve(token, scope))

    const instance = new target(...injections)
    scope.providers.set(target, instance)
    return instance
  }

  private lookupImports<T>(target: any, scope: SynapseModule): T | null {
    for (const subModule of scope.imports) {
      if (subModule.exports.has(target)) {
        return this.resolve<T>(target, subModule)
      }
    }
    return null
  }
}
