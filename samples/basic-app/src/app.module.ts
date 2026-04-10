import { Module } from '../../../packages/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoreModule } from './modules/core/core.module';
import { LoginModule } from './modules/login/login.module';

@Module({
  imports: [CoreModule, LoginModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}