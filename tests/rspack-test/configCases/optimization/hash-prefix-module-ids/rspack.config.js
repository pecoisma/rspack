const rspack = require('@rspack/core');

/** @type {import("@rspack/core").Configuration[]} */
module.exports = [
  {
    optimization: {
      moduleIds: 'hash-prefix',
    },
  },
  {
    entry: './min-length',
    optimization: {
      moduleIds: false,
    },
    plugins: [new rspack.ids.HashPrefixModuleIdsPlugin({ minLength: 1 })],
  },
];
