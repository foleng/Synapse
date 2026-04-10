import { METADATA_KEYS } from '../common/constants';

export function generateDependencyGraph(rootModule: any): any {
  const graph = {
    module: rootModule.name,
    providers: [],
    controllers: [],
    imports: []
  };

  // 收集当前模块的 providers
  const providers = Reflect.getMetadata(METADATA_KEYS.PROVIDERS, rootModule) || [];
  graph.providers = providers.map(p => p.name);

  // 收集当前模块的 controllers
  const controllers = Reflect.getMetadata(METADATA_KEYS.CONTROLLERS, rootModule) || [];
  graph.controllers = controllers.map(c => c.name);

  // 递归处理导入的模块
  const imports = Reflect.getMetadata(METADATA_KEYS.IMPORTS, rootModule) || [];
  console.log('[Dependency Graph] 处理导入模块:', imports.map(m => m.name));
  graph.imports = imports.map(m => {
    console.log('[Dependency Graph] 递归处理模块:', m.name);
    const moduleGraph = generateDependencyGraph(m);
    console.log('[Dependency Graph] 模块', m.name, '的依赖图谱:', JSON.stringify(moduleGraph, null, 2));
    return moduleGraph;
  });

  return graph;
}