'use strict';

const {camelCase} = require('lodash/fp');
const requireDirectory = require('../require-directory');

module.exports = requireDirectory(module, __dirname, {
  rename: camelCase,
});
