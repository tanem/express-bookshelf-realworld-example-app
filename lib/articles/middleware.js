'use strict';

const Boom = require('@hapi/boom');

exports.isArticleAuthor = async (req, res, next) => {
  const {user} = req;
  const {locals: {article} = {}} = res;

  if (article.get('author') !== user.id) {
    throw Boom.forbidden();
  }

  next();
};
