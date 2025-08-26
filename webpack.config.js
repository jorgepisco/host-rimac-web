// shell-rimac/webpack.config.js
const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');
const webpack = require('webpack');

module.exports = withModuleFederationPlugin({
  remotes: {
    "mfeCrearCuenta": "http://localhost:4201/remoteEntry.js",
  },
  shared: {
    ...shareAll({ 
      singleton: true, 
      strictVersion: true, 
      requiredVersion: 'auto' 
    }),
  },
}, {
  resolve: {
    fallback: {
      "crypto": false,
      "stream": false,
      "buffer": require.resolve("buffer"),
      "util": false,
      "assert": false,
      "http": false,
      "https": false,
      "os": false,
      "url": false,
      "fs": false,
      "path": false,
      "process": require.resolve("process/browser")
    }
  },
  plugins: [
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
      'global': 'globalThis',
    }),
    new webpack.ProvidePlugin({
      Buffer: ['buffer', 'Buffer'],
      process: 'process/browser',
    })
  ]
});