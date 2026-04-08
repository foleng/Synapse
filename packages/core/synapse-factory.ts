import { SynapseContainer } from './injector/container';
import { METADATA_KEYS } from '../common/constants';
import { ExpressAdapter } from '../platform-express/express-adapter';

export class SynapseFactory {
  static create(rootModule: any) {
    const container = new SynapseContainer();
    console.log('[Synapse] 神经网络初始化中...');

    // 1. 解析 Providers (Service)
    const providers = Reflect.getMetadata(METADATA_KEYS.PROVIDERS, rootModule) || [];
    providers.forEach(provider => container.resolve(provider));

    // 2. 解析 Controllers
    const controllers = Reflect.getMetadata(METADATA_KEYS.CONTROLLERS, rootModule) || [];
    const controllerInstances = controllers.map(controller => container.resolve(controller));

    // 3. 启动 Web 适配器
    const adapter = new ExpressAdapter();
    adapter.bindControllers(controllerInstances);

    return adapter;
  }
}