import { Module } from '@synapse/common';
import { UserService } from '../services/user.service';
import { ConfigService } from '../services/config.service';
import { LoginModule } from './login/login.module';

@Module({
  imports: [LoginModule],
  providers: [UserService, ConfigService],
  exports: [UserService, ConfigService]
})
export class AppModule {}
