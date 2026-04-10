import { METADATA_KEYS } from '../constants';

export function Catch(...exceptions: any[]): ClassDecorator {
  return (target) => {
    Reflect.defineMetadata('synapse:catch', exceptions, target);
  };
}