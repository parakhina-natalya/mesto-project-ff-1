const presets = [
  ['@babel/preset-env', {
    targets: {
      edge: '17',
      ie: '11',
      firefox: '50',
      chrome: '64',
      safari: '11.1'
    }
  }]
];

const plugins = [
  ['babel-plugin-polyfill-corejs3', {
    method: 'entry-global',
    version: '3'
  }]
];

module.exports = {
  sourceType: 'unambiguous',
  presets,
  plugins
};