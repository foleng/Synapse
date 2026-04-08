import { Controller, Get, Post, Body, Query, Param } from '../../../packages/common';
import { AppService } from './app.service';

@Controller('users')
export class AppController {
  constructor(private readonly appService: AppService) {}

  // 测试 Query: /users/find?id=123
  @Get('find')
  getUser(@Query('id') id: string) {
    return {
      message: `正在查询 ID 为 ${id} 的用户`,
      data: this.appService.getHello()
    };
  }

  // 测试 Body: POST /users/create
  @Post('create')
  createUser(@Body() userData: any) {
    console.log('接收到数据:', userData);
    return {
      success: true,
      received: userData
    };
  }
}