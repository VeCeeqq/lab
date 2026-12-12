'use strict';

const pipe = (...fns) => {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new TypeError('All arguments must be functions');
    }
  }

  return value => {
    let result = value;
    for (const fn of fns) {
      result = fn(result);
    }
    return result;
  };
};

module.exports = { pipe };
