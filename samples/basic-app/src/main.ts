import { SynapseFactory } from '../../../packages/core/synapse-factory';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = SynapseFactory.create(AppModule);
  
  app.listen(3000, () => {
    console.log('[Synapse] 服务已在端口 3000 激活...');
  });
}

bootstrap();
