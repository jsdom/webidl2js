"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const URL = require("./URL.js");

exports.convert = (globalObject, value, { context = "The provided value" } = {}) => {
  if (typeof value !== "function") {
    throw new globalObject.TypeError(`${context} is not a function`);
  }

  function invokeTheCallbackFunction(url, string) {
    const thisArg = $webidl2js.tryWrapperForImpl(this);
    let callResult;

    url = $webidl2js.tryWrapperForImpl(url);

    callResult = Reflect.apply(value, thisArg, [url, string]);

    callResult = URL.convert(globalObject, callResult, { context });

    return callResult;
  }

  invokeTheCallbackFunction.construct = (url, string) => {
    url = $webidl2js.tryWrapperForImpl(url);

    let callResult = Reflect.construct(value, [url, string]);

    callResult = URL.convert(globalObject, callResult, { context });

    return callResult;
  };

  invokeTheCallbackFunction[$webidl2js.wrapperSymbol] = value;
  invokeTheCallbackFunction.objectReference = value;

  return invokeTheCallbackFunction;
};
