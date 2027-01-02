'use strict';

const Boom = require('@hapi/boom');

exports.isCommentAuthor = async (req, res, next) => {
  const {user} = req;
  const {locals: {comment} = {}} = res;

  if (comment.get('author') !== user.id) {
    throw Boom.forbidden();
  }

  next();
};
