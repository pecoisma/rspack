import { type BuiltinPlugin, BuiltinPluginName } from '@rspack/binding';
import { createBuiltinPlugin, RspackBuiltinPlugin } from './base';

export interface HashPrefixModuleIdsPluginOptions {
  minLength?: number;
}

export class HashPrefixModuleIdsPlugin extends RspackBuiltinPlugin {
  name = BuiltinPluginName.HashPrefixModuleIdsPlugin;
  affectedHooks = 'compilation' as const;

  constructor(private options: HashPrefixModuleIdsPluginOptions = {}) {
    super();
  }

  raw(): BuiltinPlugin {
    return createBuiltinPlugin(this.name, { ...this.options });
  }
}
