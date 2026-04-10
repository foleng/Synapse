import express, { Express, Request, Response, NextFunction } from 'express'
import { METADATA_KEYS, RouteParamtypes } from '../common/constants'
import { ExceptionFilter } from "@synapse/common/interfaces/exception-filter.interface"
import { HttpException } from '../common/exceptions'

/**
 * ExpressAdapter
 * 职责：将 Synapse 的元数据逻辑桥接到真实的 Express 服务器上
 */
export class ExpressAdapter {
  private readonly instance: Express
  private globalFilters: ExceptionFilter[] = []

  // 允许用户注册全局过滤器
  useGlobalFilters(...filters: ExceptionFilter[]) {
    this.globalFilters.push(...filters)
  }

  constructor() {
    this.instance = express()
    // 默认开启 JSON 解析，否则 @Body 拿不到数据
    this.instance.use(express.json())
  }

  /**
   * 核心方法：将 Controller 实例与 Express 路由绑定
   * @param controllers 由 SynapseContainer 实例化后的控制器数组
   */
  bindControllers(controllers: any[]) {
    controllers.forEach((controllerInstance) => {
      const target = controllerInstance.constructor
      const prototype = Object.getPrototypeOf(controllerInstance)

      // 1. 获取类级别的基础路径 (例如: 'users')
      const controllerPath =
        Reflect.getMetadata(METADATA_KEYS.CONTROLLER, target) || ''

      // 2. 遍历控制器原型上的所有方法
      const methodNames = Object.getOwnPropertyNames(prototype).filter(
        (prop) =>
          prop !== 'constructor' && typeof prototype[prop] === 'function',
      )

      methodNames.forEach((methodName) => {
        const handler = prototype[methodName]

        // 3. 读取方法级别的元数据 (路径、HTTP动词、参数配置)
        const path = Reflect.getMetadata(METADATA_KEYS.PATH, handler)
        const httpMethod = Reflect.getMetadata(METADATA_KEYS.METHOD, handler)
        const paramMetadata =
          Reflect.getMetadata(METADATA_KEYS.PARAMS, target, methodName) || []

        // 如果该方法被路由装饰器（如 @Get）标记了
        if (httpMethod && path !== undefined) {
          // 拼接完整路径并修复双斜杠: //users//list -> /users/list
          const fullPath = `/${controllerPath}/${path}`.replace(/\/+/g, '/')

          console.log(
            `[Synapse] Mapped Route: [${httpMethod.toUpperCase()}] ${fullPath}`,
          )

          // 4. 注册到真实的 Express 实例
          this.instance[httpMethod as 'get'](
            fullPath,
            async (req: Request, res: Response, next: NextFunction) => {
              try {
                // --- 参数自动注入核心逻辑 ---
                const args: any[] = []

                // 根据装饰器记录的“小黑账”，从 req/res 中抠出数据
                paramMetadata.forEach((param: any) => {
                  const { index, type, data } = param
                  switch (type) {
                    case RouteParamtypes.BODY:
                      args[index] = data ? req.body?.[data] : req.body
                      break
                    case RouteParamtypes.QUERY:
                      args[index] = data ? req.query?.[data] : req.query
                      break
                    case RouteParamtypes.PARAM:
                      args[index] = data ? req.params?.[data] : req.params
                      break
                    case RouteParamtypes.REQUEST:
                      args[index] = req
                      break
                    case RouteParamtypes.RESPONSE:
                      args[index] = res
                      break
                    default:
                      args[index] = undefined
                  }
                })

                // 5. 执行控制器方法
                // 使用 await 支持异步 Controller 方法
                const result = await controllerInstance[methodName](...args)

                // 6. 响应处理
                // 如果用户已经在方法里用了 @Res 并手动发送了响应(res.send)，这里就不再处理
                if (!res.headersSent) {
                  if (result === undefined) {
                    res.status(204).send() // 无内容
                  } else if (typeof result === 'object') {
                    res.json(result) // 自动转 JSON
                  } else {
                    res.send(String(result)) // 转字符串发送
                  }
                }
              } catch (err) {
                this.handleException(err, req, res)
              }
            },
          )
        }
      })
    })
  }

  private handleException(error: any, req: any, res: any) {
    console.error(error, req, res)
    // 1. 尝试匹配用户自定义的过滤器
    for (const filter of this.globalFilters) {
      const caughtExceptions =
        Reflect.getMetadata('synapse:catch', filter.constructor) || []
      const isMatch =
        caughtExceptions.some((ex) => error instanceof ex) ||
        caughtExceptions.length === 0

      if (isMatch) {
        return filter.catch(error, req, res)
      }
    }

    // 2. 如果没有匹配的过滤器，执行默认兜底逻辑
    const status = error instanceof HttpException ? error.status : 500
    const response =
      error instanceof HttpException
        ? error.getResponse()
        : {
            statusCode: 500,
            message: 'Internal Server Error',
            error: error.message,
          }

    res.status(status).json(response)
  }

  /**
   * 启动服务器
   */
  listen(port: number, callback?: () => void) {
    this.instance.listen(port, callback)
  }

  /**
   * 获取底层的 Express 实例 (预留给需要直接操作 Express 的场景)
   */
  getHttpServer(): Express {
    return this.instance
  }
}
