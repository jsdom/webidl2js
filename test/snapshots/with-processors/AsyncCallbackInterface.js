"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

exports.convert = (globalObject, value, { context = "The provided value" } = {}) => {
  if (!$webidl2js.isObject(value)) {
    throw new globalObject.TypeError(`${context} is not an object.`);
  }

  function callTheUserObjectsOperation() {
    let thisArg = $webidl2js.tryWrapperForImpl(this);
    let O = value;
    let X = O;

    try {
      if (typeof O !== "function") {
        X = O["asyncMethod"];
        if (typeof X !== "function") {
          throw new globalObject.TypeError(
            `${context} does not correctly implement AsyncCallbackInterface.`,
          );
        }
        thisArg = O;
      }

      let callResult = Reflect.apply(X, thisArg, []);

      callResult = new globalObject.Promise((resolve) =>
        $webidl2js.safePromiseResolve(resolve, callResult),
      );
      return callResult;
    } catch (err) {
      return globalObject.Promise.reject(err);
    }
  }

  callTheUserObjectsOperation[$webidl2js.wrapperSymbol] = value;
  callTheUserObjectsOperation.objectReference = value;

  return callTheUserObjectsOperation;
};

exports.install = (globalObject, globalNames) => {};
