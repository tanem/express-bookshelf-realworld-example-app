'use strict';

const jwt = require('jsonwebtoken');
const config = require('../config');

expect.extend({
  isISO8601(received) {
    return {
      pass: !isNaN(new Date(received).getTime()),
      message: () =>
        `expected ${this.utils.printReceived(received)} ${this.isNot ? 'not ' : ''}to be an ISO 8601 date`,
    };
  },
  isValidJWT(received, username) {
    const decoded = jwt.verify(received, config.get('secret'));
    return {
      pass:
        typeof decoded.id === 'number' &&
        decoded.username === username &&
        (decoded.exp - decoded.iat) / 60 / 60 / 24 === 7,
      message: () =>
        `expected ${this.utils.printReceived(received)} ${this.isNot ? 'not ' : ''}to be a valid JWT for ${this.utils.printExpected(username)}`,
    };
  },
});
