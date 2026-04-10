import { Module } from 'e:/me/Synapse/packages/common';
import { LoginService } from './login.service';
import { LoginController } from './login.controller';
import { UserModule } from '../user/user.module';

@Module({
  imports: [UserModule],
  providers: [LoginService],
  controllers: [LoginController],
  exports: [LoginService]
})
export class LoginModule {}
