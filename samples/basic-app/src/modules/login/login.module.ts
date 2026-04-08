import { Module } from '@synapse/common';
import { LoginService } from './login.service';
import { LoginController } from './login.controller';

@Module({
  providers: [LoginService],
  controllers: [LoginController],
  exports: [LoginService]
})
export class LoginModule {}
