import { SynapseFactory } from '../../../packages/core/synapse-factory';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";

async function bootstrap() {
  const app = SynapseFactory.create(AppModule);

  // 注册 HttpExceptionFilter
  app.useGlobalFilters(new HttpExceptionFilter());
  
  app.listen(3000, () => {
    console.log('[Synapse] 服务已在端口 3000 激活...');
  });
}

bootstrap();
