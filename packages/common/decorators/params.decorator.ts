import { METADATA_KEYS, RouteParamtypes } from '../constants';

// 这是一个通用的辅助函数，用来创建各种参数装饰器
function createRouteParamDecorator(type: RouteParamtypes) {
  return (data?: string): ParameterDecorator => {
    return (target, propertyKey, parameterIndex) => {
      // 1. 先从方法上拿到现有的参数元数据（如果没有就初始化空数组）
      const existingParams = Reflect.getMetadata(METADATA_KEYS.PARAMS, target.constructor, propertyKey!) || [];

      // 2. 将当前的参数配置存进去
      // data 是可选的，比如 @Query('id') 里的 'id'
      existingParams.push({
        index: parameterIndex,
        type,
        data,
      });

      // 3. 重新存回元数据
      Reflect.defineMetadata(METADATA_KEYS.PARAMS, existingParams, target.constructor, propertyKey!);
    };
  };
}

export const Body = createRouteParamDecorator(RouteParamtypes.BODY);
export const Query = createRouteParamDecorator(RouteParamtypes.QUERY);
export const Param = createRouteParamDecorator(RouteParamtypes.PARAM);
export const Req = createRouteParamDecorator(RouteParamtypes.REQUEST);
export const Res = createRouteParamDecorator(RouteParamtypes.RESPONSE);