'use strict';

const { EventEmitter } = require('events');

const compose = (...fns) => {
  const events = new EventEmitter();
  const composed = value => {
    let result = value;
    for (let i = fns.length - 1; i >= 0; i--) {
      try {
        result = fns[i](result);
      } catch (error) {
        if (events.listenerCount('error') > 0) {
          events.emit('error', error);
        }
        return undefined;
      }
    }
    return result;
  };

  composed.on = (event, listener) => {
    events.on(event, listener);
    return composed;
  };

  return composed;
};

module.exports = { compose };
