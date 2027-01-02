#!/bin/bash

set -eo pipefail

if [ "$NODE_ENV" = "production" ]; then
  node lib/server.js
else
  npx knex --knexfile config/knexfile.js migrate:latest
  node --watch lib/server.js | npx pino-pretty -c -t
fi  
