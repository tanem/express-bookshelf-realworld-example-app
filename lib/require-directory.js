'use strict';

const fs = require('fs');
const path = require('path');

const identity = (value) => value;

// Requires the `.js` files in a directory and its subdirectories, in name
// order, and returns an object with the same structure. The calling module is
// skipped, so an `index.js` can load the other files next to it.
module.exports = function requireDirectory(
  caller,
  directory,
  {include = /\.js$/, rename = identity, visit = identity} = {},
) {
  const result = {};

  fs.readdirSync(directory)
    .sort()
    .forEach((name) => {
      const file = path.join(directory, name);

      if (fs.statSync(file).isDirectory()) {
        const files = requireDirectory(caller, file, {include, rename, visit});
        if (Object.keys(files).length > 0) {
          result[rename(name)] = files;
        }
      } else if (file !== caller.filename && include.test(file)) {
        result[rename(path.basename(name, '.js'))] = visit(require(file));
      }
    });

  return result;
};
