'use strict';

const Boom = require('@hapi/boom');
const passport = require('passport');

module.exports = async (req, res, next) => {
  const {body: {user: {email, password} = {}} = {}} = req;

  if (!email || !password) {
    return next(
      Boom.badData('', {
        ...(email ? {} : {email: ['is invalid']}),
        ...(password ? {} : {password: ['is invalid']}),
      }),
    );
  }

  passport.authenticate('local', {session: false}, (error, user) => {
    if (error) {
      return next(error);
    }
    req.user = user;
    next();
  })(req, res, next);
};
