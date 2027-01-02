'use strict';

module.exports = async (req, res, next) => {
  const {
    app: {
      locals: {
        services: {users},
      },
    },
    params: {username} = {},
  } = req;
  const {
    locals: {trx},
  } = res;

  const user = await users.fetch({username}, {trx});

  res.locals.user = user;

  next();
};
