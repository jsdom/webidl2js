"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

exports.convert = (globalObject, value, { context = "The provided value" } = {}) => {
  if (typeof value !== "function") {
    throw new globalObject.TypeError(`${context} is not a function`);
  }

  function invokeTheCallbackFunction(...args) {
    const thisArg = $webidl2js.tryWrapperForImpl(this);
    let callResult;

    for (let i = 0; i < Math.min(args.length, 2); i++) {
      args[i] = $webidl2js.tryWrapperForImpl(args[i]);
    }

    if (args.length < 1) {
      for (let i = args.length; i < 1; i++) {
        args[i] = undefined;
      }
    } else if (args.length > 2) {
      args.length = 2;
    }

    callResult = Reflect.apply(value, thisArg, args);
  }

  invokeTheCallbackFunction.construct = (...args) => {
    for (let i = 0; i < Math.min(args.length, 2); i++) {
      args[i] = $webidl2js.tryWrapperForImpl(args[i]);
    }

    if (args.length < 1) {
      for (let i = args.length; i < 1; i++) {
        args[i] = undefined;
      }
    } else if (args.length > 2) {
      args.length = 2;
    }

    let callResult = Reflect.construct(value, args);
  };

  invokeTheCallbackFunction[$webidl2js.wrapperSymbol] = value;
  invokeTheCallbackFunction.objectReference = value;

  return invokeTheCallbackFunction;
};
