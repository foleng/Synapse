import { Module } from '@synapse/common';
import { UserService } from '../services/user.service';
import { ConfigService } from '../services/config.service';
import { LoginModule } from './login/login.module';
import { CoreModule } from './core/core.module';

@Module({
  imports: [CoreModule, LoginModule],
  providers: [UserService, ConfigService],
  exports: [UserService, ConfigService]
})
export class AppModule {}
