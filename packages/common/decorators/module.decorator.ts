import { METADATA_KEYS } from '../constants';

export interface ModuleMetadata {
  imports?: any[];
  providers?: any[];
  controllers?: any[];
  exports?: any[];
}

export function Module(metadata: ModuleMetadata): ClassDecorator {
  return (target) => {
    Reflect.defineMetadata(METADATA_KEYS.MODULE, true, target);
    Reflect.defineMetadata(METADATA_KEYS.IMPORTS, metadata.imports || [], target);
    Reflect.defineMetadata(METADATA_KEYS.PROVIDERS, metadata.providers || [], target);
    Reflect.defineMetadata(METADATA_KEYS.CONTROLLERS, metadata.controllers || [], target);
    Reflect.defineMetadata(METADATA_KEYS.EXPORTS, metadata.exports || [], target);
  };
}