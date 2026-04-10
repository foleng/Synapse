import { SynapseContainer } from './injector/container';
import { SynapseScanner } from './scanner';
import { ExpressAdapter } from '../platform-express/express-adapter';
import { METADATA_KEYS } from '../common/constants';

/**
 * SynapseFactory
 * 职责：框架的入口类，负责协调扫描器、容器和适配器，完成应用的启动引导。
 */
export class SynapseFactory {
  
  /**
   * 创建应用实例
   * @param rootModule 根模块（应用的起点）
   * @returns 返回 Express 适配器，用于启动监听
   */
  static create(rootModule: any) {
    console.log('[Synapse] 正在启动神经网络...');

    // 1. 初始化核心组件
    const container = new SynapseContainer();
    const scanner = new SynapseScanner(container);

    // 2. 扫描阶段：构建模块依赖树 (Module Tree)
    // 扫描器会递归寻找 imports，并在 container 中创建对应的 SynapseModule 实例
    const rootSynapseModule = scanner.scan(rootModule);

    // 3. 准备阶段：获取扫描到的所有模块映射表
    const modulesMap = container.getModules();
    console.log(`[Synapse] 扫描完成，共加载 ${modulesMap.size} 个模块。`);

    // 4. 实例化阶段：解析所有 Provider (Service)
    // 必须先实例化 Provider，确保 Controller 初始化时依赖已经就绪
    modulesMap.forEach((synapseModule, metatype) => {
      const providers = Reflect.getMetadata(METADATA_KEYS.PROVIDERS, metatype) || [];
      providers.forEach(provider => {
        // 在各自的模块作用域下解析，resolve 内部会处理单例和作用域可见性
        container.resolve(provider, synapseModule);
      });
    });

    // 5. 实例化阶段：解析所有 Controller
    const allControllerInstances: any[] = [];
    modulesMap.forEach((synapseModule, metatype) => {
      const controllers = Reflect.getMetadata(METADATA_KEYS.CONTROLLERS, metatype) || [];
      controllers.forEach(controller => {
        const instance = container.resolve(controller, synapseModule);
        allControllerInstances.push(instance);
      });
    });

    // 6. 平台适配阶段：连接 Express
    const adapter = new ExpressAdapter();
    
    // 将所有控制器实例交给适配器，适配器会解析其方法上的 @Get/@Post 等并注册路由
    adapter.bindControllers(allControllerInstances);

    console.log('[Synapse] 引导程序执行完毕，神经网络已激活。');

    // 返回适配器，用户可以调用 app.listen(3000)
    return adapter;
  }
}