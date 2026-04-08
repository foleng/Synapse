# Synapse

一个轻量级的 TypeScript IoC 框架。

## 项目结构

```
Synapse/
├── packages/
│   ├── common/           # 公共接口、装饰器
│   │   ├── decorators/  # @Module, @Injectable 等装饰器
│   │   └── interfaces/  # 基础接口定义
│   └── core/             # 框架核心引擎
│       ├── injector/     # IoC 容器、实例加载器
│       ├── scanner.ts     # 依赖树扫描
│       └── origin-factory.ts  # 启动引导
├── samples/
│   └── basic-app/        # 示例应用
└── tsconfig.json
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 运行示例

```bash
cd samples/basic-app
npm install
npm start
```

## 核心概念

### @Module 装饰器

定义一个模块，声明 providers 和 imports：

```typescript
import { Module } from '@synapse/common';

@Module({
  providers: [UserService, ConfigService],
  exports: [UserService, ConfigService]
})
export class AppModule {}
```

### @Injectable 装饰器

标识一个类为可注入的服务：

```typescript
import { Injectable } from '@synapse/common';

@Injectable()
export class UserService {
  getUsers() {
    return ['Alice', 'Bob'];
  }
}
```

### OriginFactory

启动框架并获取模块引用：

```typescript
import { OriginFactory } from '@synapse/core';

const factory = new OriginFactory();
const moduleRef = factory.bootstrap(AppModule);

const userService = moduleRef.get(UserService);
```

## 开发

```bash
# 编译
npm run build

# 监听模式
npm run dev
```
