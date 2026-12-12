'use strict';

const contract = (fn, ...types) => {
  const argumentTypes = types.slice(0, -1);
  const resultType = types[types.length - 1];

  return (...args) => {
    if (args.length !== argumentTypes.length) {
      throw new TypeError('Argument count mismatch');
    }

    for (let i = 0; i < argumentTypes.length; i++) {
      if (args[i] == null || args[i].constructor !== argumentTypes[i]) {
        throw new TypeError('Argument type mismatch');
      }
    }

    const result = fn(...args);
    if (result == null || result.constructor !== resultType) {
      throw new TypeError('Return type mismatch');
    }
    return result;
  };
};

module.exports = { contract };

