export const METADATA_KEYS = {
  INJECTABLE: 'synapse:injectable',
  MODULE: 'synapse:module',
  CONTROLLER: 'synapse:controller',
  IMPORTS: 'synapse:imports',
  PROVIDERS: 'synapse:providers',
  CONTROLLERS: 'synapse:controllers',
  PATH: 'synapse:path',
  METHOD: 'synapse:method',
  BODY: 'synapse:body',
  PARAM: 'synapse:param',
  QUERY: 'synapse:query',
  PARAMS: 'synapse:params', // 用于存储方法参数的配置
  EXPORTS: 'synapse:exports',
};

// 定义参数类型的枚举，方便内部识别
export enum RouteParamtypes {
  BODY = 'BODY',
  QUERY = 'QUERY',
  PARAM = 'PARAM',
  REQUEST = 'REQUEST',
  RESPONSE = 'RESPONSE',
}