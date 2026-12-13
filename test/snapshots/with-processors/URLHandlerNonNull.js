"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

exports.convert = (globalObject, value, { context = "The provided value" } = {}) => {
  function invokeTheCallbackFunction(url) {
    const thisArg = $webidl2js.tryWrapperForImpl(this);
    let callResult;

    if (typeof value === "function") {
      url = $webidl2js.tryWrapperForImpl(url);

      callResult = Reflect.apply(value, thisArg, [url]);
    }

    callResult = $conversions["any"](callResult, { context, globals: globalObject });

    return callResult;
  }

  invokeTheCallbackFunction.construct = (url) => {
    url = $webidl2js.tryWrapperForImpl(url);

    let callResult = Reflect.construct(value, [url]);

    callResult = $conversions["any"](callResult, { context, globals: globalObject });

    return callResult;
  };

  invokeTheCallbackFunction[$webidl2js.wrapperSymbol] = value;
  invokeTheCallbackFunction.objectReference = value;

  return invokeTheCallbackFunction;
};
