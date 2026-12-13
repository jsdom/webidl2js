"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

exports.convert = (globalObject, value, { context = "The provided value" } = {}) => {
  if (typeof value !== "function") {
    throw new globalObject.TypeError(`${context} is not a function`);
  }

  function invokeTheCallbackFunction(primitive, wrapped) {
    const thisArg = $webidl2js.tryWrapperForImpl(this);
    let callResult;

    wrapped = $webidl2js.tryWrapperForImpl(wrapped);

    callResult = Reflect.apply(value, thisArg, [primitive, wrapped]);

    callResult = $conversions["long"](callResult, { context, globals: globalObject });

    return callResult;
  }

  invokeTheCallbackFunction.construct = (primitive, wrapped) => {
    wrapped = $webidl2js.tryWrapperForImpl(wrapped);

    let callResult = Reflect.construct(value, [primitive, wrapped]);

    callResult = $conversions["long"](callResult, { context, globals: globalObject });

    return callResult;
  };

  invokeTheCallbackFunction[$webidl2js.wrapperSymbol] = value;
  invokeTheCallbackFunction.objectReference = value;

  return invokeTheCallbackFunction;
};
