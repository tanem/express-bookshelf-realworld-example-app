'use strict';

const ExtractJwt = require('passport-jwt').ExtractJwt;

exports.create = async (req, res) => {
  const {body: {user: {email, password, username} = {}} = {}} = req;
  const {
    app: {
      locals: {
        services: {users},
      },
    },
    locals: {trx},
  } = res;

  const user = await users.create(
    {
      bio: '',
      email,
      image: '',
      username,
      password,
    },
    {trx},
  );

  res.status(201).json({user: users.getAuthJSON(user)});
};

exports.login = (req, res) => {
  const {user} = req;
  const {
    app: {
      locals: {
        services: {users},
      },
    },
  } = res;

  res.json({user: users.getAuthJSON(user)});
};

exports.get = async (req, res) => {
  const {user} = req;
  const {
    app: {
      locals: {
        services: {users},
      },
    },
  } = res;

  const token = ExtractJwt.fromAuthHeaderWithScheme('Token')(req);

  res.json({
    user: users.getAuthJSON(user, token),
  });
};

exports.update = async (req, res) => {
  const {body: {user: payload} = {}, user} = req;
  const {
    app: {
      locals: {
        services: {users},
      },
    },
    locals: {trx},
  } = res;

  const token = ExtractJwt.fromAuthHeaderWithScheme('Token')(req);
  const updatedUser = await users.update(user, payload, {trx});

  res.json({
    user: users.getAuthJSON(updatedUser, token),
  });
};
