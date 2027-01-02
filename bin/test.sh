#!/bin/bash

set -e

# Lets Jest load ES modules such as slug with require().
export NODE_OPTIONS=--experimental-vm-modules

if [ "$CI" = true ]; then
  npx jest -i --coverage
else
  npx jest -i "$@"
fi