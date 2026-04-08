/**
 * 依赖注入容器接口
 */
export interface IContainer {
  get<T>(token: any): T;
  getOptional<T>(token: any): T | undefined;
  has(token: any): boolean;
}

/**
 * 实例加载器接口
 */
export interface IInstanceLoader {
  loadInstance(target: any, container: IContainer): any;
}

/**
 * 扫描器接口
 */
export interface IScanner {
  scan(modules: any[]): void;
}
