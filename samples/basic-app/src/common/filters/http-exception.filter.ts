// 注意：这里的导入路径要指向你的 packages/common
import { ExceptionFilter } from "../../../../../packages/common/interfaces/exception-filter.interface";
import { HttpException } from "../../../../../packages/common/exceptions";
import { Catch } from "../../../../../packages/common/decorators/catch.decorator";
import { Request, Response } from 'express';

@Catch(HttpException) // 告诉 Synapse，这个过滤器专门负责拦截 HttpException 及其子类
export class HttpExceptionFilter implements ExceptionFilter {
  
  catch(exception: HttpException, req: Request, res: Response) {
    const status = exception.status;
    
    // 这里就是你定义的“漂亮”的报错格式
    res.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: req.url,
      message: exception.message,
      // 你甚至可以增加自定义字段，比如“开发建议”
      suggestion: '请检查请求参数或登录状态'
    });
  }
}