'use strict';

const array = () => {
  const items = [];
  const get = index => items[index];

  get.push = value => items.push(value);
  get.pop = () => items.pop();

  return get;
};

module.exports = { array };
