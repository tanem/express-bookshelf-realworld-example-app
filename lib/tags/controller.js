'use strict';

exports.index = async (req, res) => {
  const {
    app: {
      locals: {
        services: {tags},
      },
    },
  } = res;

  const allTags = await tags.index();

  res.json({tags: allTags.pluck('name')});
};
