import 'reflect-metadata';
import { METADATA_KEYS } from '../constants';


export function Controller(path: string = ''): ClassDecorator {
  return (target) => {
    Reflect.defineMetadata(METADATA_KEYS.CONTROLLER, path, target);
  };
}

export function Get(path: string = ''): MethodDecorator {
  return (target, key, descriptor: PropertyDescriptor) => {
    Reflect.defineMetadata(METADATA_KEYS.PATH, path, descriptor.value);
    Reflect.defineMetadata(METADATA_KEYS.METHOD, 'get', descriptor.value);
  };
}

export function Post(path: string = ''): MethodDecorator {
  return (target, key, descriptor: PropertyDescriptor) => {
    Reflect.defineMetadata(METADATA_KEYS.PATH, path, descriptor.value);
    Reflect.defineMetadata(METADATA_KEYS.METHOD, 'post', descriptor.value);
  };
}

export function Body(): ParameterDecorator {
  return (target, key, index) => {
    Reflect.defineMetadata(METADATA_KEYS.BODY, index, target, key);
  };
}

export function Param(paramName: string): ParameterDecorator {
  return (target, key, index) => {
    Reflect.defineMetadata(METADATA_KEYS.PARAM, { paramName, index }, target, key);
  };
}

export function Query(paramName: string): ParameterDecorator {
  return (target, key, index) => {
    Reflect.defineMetadata(METADATA_KEYS.QUERY, { paramName, index }, target, key);
  };
}