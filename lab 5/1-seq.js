'use strict';

const seq = (...functions) => {
  const list = [...functions];

  return value => {
    if (typeof value === 'number') {
      let result = value;
      for (const fn of list) {
        result = fn(result);
      }
      return result;
    }

    if (typeof value === 'function') {
      list.unshift(value);
      return seq(...list);
    }
  };
};

module.exports = { seq };
