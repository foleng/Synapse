import { Controller, Get, Post, Body, Param, NotFoundException } from 'e:/me/Synapse/packages/common';
import { LoginService } from './login.service';

@Controller('auth')
export class LoginController {
  constructor(private loginService: LoginService) {}

  @Post('login')
  async login(@Body() body: { username: string; password: string }) {
    return this.loginService.login(body.username, body.password);
  }

  @Get('validate/:token')
  async validateToken(@Param('token') token: string) {
    return this.loginService.validateToken(token);
  }

  @Get('logout')
  async logout() {
    throw new NotFoundException("token not found");
    return { message: 'logout success', statusCode: 200 };
  }
}