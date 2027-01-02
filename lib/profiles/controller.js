'use strict';

exports.get = async (req, res) => {
  const {user: authenticatedUser} = req;
  const {
    app: {
      locals: {
        services: {users},
      },
    },
    locals: {user} = {},
  } = res;

  res.json({profile: await users.getProfileJSON(user, authenticatedUser)});
};
