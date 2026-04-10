export class SynapseModule {
  public readonly providers = new Map<any, any>(); // 存储本模块的 Provider 实例
  public readonly exports = new Set<any>();        // 记录本模块导出了哪些 Token
  public readonly imports = new Set<SynapseModule>(); // 记录本模块导入了哪些其他模块

  constructor(public readonly metatype: any) {}

  addExport(provider: any) { this.exports.add(provider); }
  addImport(module: SynapseModule) { this.imports.add(module); }
}