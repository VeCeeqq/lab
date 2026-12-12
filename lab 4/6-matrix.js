'use strict';

const max = matrix => {
  let max = matrix[0][0];
  for (const array of matrix) {
    for (const number of array) {
      if (max < number) {
        max = number;
      }
    }
  }
  return max;
};

module.exports = { max };
