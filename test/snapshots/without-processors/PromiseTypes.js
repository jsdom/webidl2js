"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = [
  "voidPromiseConsumer",
  "promiseConsumer",
  "promiseOperation",
  "promiseAttribute",
];
const $enumerableStaticMembers = ["staticPromiseOperation", "staticPromiseAttribute"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "PromiseTypes";

const $interfaceDescriptor = $webidl2js.createInterfaceDescriptor();
exports.interfaceDescriptor = $interfaceDescriptor;

function $requireImpl(wrapper, globalObject, context) {
  return $webidl2js.requireImplForWrapper(
    wrapper,
    $interfaceDescriptor,
    globalObject,
    interfaceName,
    context,
  );
}

exports.is = (value) => {
  return $webidl2js.implForWrapperWithInterface(value, $interfaceDescriptor) !== null;
};
exports.isImpl = (value) => {
  return $webidl2js.isObject(value) && value instanceof Impl.implementation;
};
exports.convert = (globalObject, value, { context = "The provided value" } = {}) => {
  const impl = $webidl2js.implForWrapperWithInterface(value, $interfaceDescriptor);
  if (impl !== null) {
    return impl;
  }
  throw new globalObject.TypeError(`${context} is not of type 'PromiseTypes'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["PromiseTypes"].prototype;
  }

  return Object.create(proto);
}

exports.create = (globalObject, constructorArgs, privateData) => {
  const wrapper = makeWrapper(globalObject);
  return exports.setup(wrapper, globalObject, constructorArgs, privateData);
};

exports.createImpl = (globalObject, constructorArgs, privateData) => {
  const wrapper = exports.create(globalObject, constructorArgs, privateData);
  return $webidl2js.implForWrapper(wrapper);
};

function getUnforgeables(globalObject) {
  let unforgeables = unforgeablesMap.get(globalObject);
  if (unforgeables === undefined) {
    unforgeables = Object.create(null);
    $webidl2js.define(unforgeables, {
      unforgeablePromiseOperation() {
        try {
          const $impl = $requireImpl(
            this ?? globalObject,
            globalObject,
            "unforgeablePromiseOperation",
          );
          return $webidl2js.tryWrapperForImpl($impl.unforgeablePromiseOperation());
        } catch (e) {
          return globalObject.Promise.reject(e);
        }
      },
      get unforgeablePromiseAttribute() {
        try {
          const $impl = $requireImpl(
            this ?? globalObject,
            globalObject,
            "get unforgeablePromiseAttribute",
          );
          return $webidl2js.tryWrapperForImpl($impl["unforgeablePromiseAttribute"]);
        } catch (e) {
          return globalObject.Promise.reject(e);
        }
      },
    });
    Object.defineProperties(unforgeables, {
      unforgeablePromiseOperation: { configurable: false, writable: false },
      unforgeablePromiseAttribute: { configurable: false },
    });
    unforgeablesMap.set(globalObject, unforgeables);
  }
  return unforgeables;
}

exports._internalSetup = (wrapper, globalObject) => {
  $webidl2js.define(wrapper, getUnforgeables(globalObject));
};

exports.setup = (wrapper, globalObject, constructorArgs = [], privateData = {}) => {
  privateData.wrapper = wrapper;

  exports._internalSetup(wrapper, globalObject);
  const impl = new Impl.implementation(globalObject, constructorArgs, privateData);

  $webidl2js.registerWrapper(wrapper, impl, $interfaceDescriptor);
  impl[$webidl2js.wrapperSymbol] = wrapper;
  if (Impl.init) {
    Impl.init(impl);
  }
  return wrapper;
};

exports.new = (globalObject, newTarget) => {
  const wrapper = makeWrapper(globalObject, newTarget);

  exports._internalSetup(wrapper, globalObject);
  const impl = Object.create(Impl.implementation.prototype);

  $webidl2js.registerWrapper(wrapper, impl, $interfaceDescriptor);
  impl[$webidl2js.wrapperSymbol] = wrapper;
  if (Impl.init) {
    Impl.init(impl);
  }
  return impl;
};

const unforgeablesMap = new WeakMap();
const exposed = new Set(["Window"]);

exports.install = (globalObject, globalNames) => {
  if (!globalNames.some((globalName) => exposed.has(globalName))) {
    return;
  }

  const ctorRegistry = $webidl2js.initCtorRegistry(globalObject);
  class PromiseTypes {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    voidPromiseConsumer(p) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "voidPromiseConsumer");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'voidPromiseConsumer' on 'PromiseTypes': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = new globalObject.Promise((resolve) =>
          $webidl2js.safePromiseResolve(resolve, curArg),
        );
        args.push(curArg);
      }
      return $impl.voidPromiseConsumer(...args);
    }

    promiseConsumer(p) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "promiseConsumer");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'promiseConsumer' on 'PromiseTypes': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = new globalObject.Promise((resolve) =>
          $webidl2js.safePromiseResolve(resolve, curArg),
        );
        args.push(curArg);
      }
      return $impl.promiseConsumer(...args);
    }

    promiseOperation() {
      try {
        const $impl = $requireImpl(this ?? globalObject, globalObject, "promiseOperation");
        return $webidl2js.tryWrapperForImpl($impl.promiseOperation());
      } catch (e) {
        return globalObject.Promise.reject(e);
      }
    }

    get promiseAttribute() {
      try {
        const $impl = $requireImpl(this ?? globalObject, globalObject, "get promiseAttribute");
        return $webidl2js.tryWrapperForImpl($impl["promiseAttribute"]);
      } catch (e) {
        return globalObject.Promise.reject(e);
      }
    }

    static staticPromiseOperation() {
      try {
        return $webidl2js.tryWrapperForImpl(Impl.implementation.staticPromiseOperation());
      } catch (e) {
        return globalObject.Promise.reject(e);
      }
    }

    static get staticPromiseAttribute() {
      try {
        return $webidl2js.tryWrapperForImpl(Impl.implementation["staticPromiseAttribute"]);
      } catch (e) {
        return globalObject.Promise.reject(e);
      }
    }
  }
  $webidl2js.makeEnumerable(PromiseTypes.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(PromiseTypes.prototype, {
    [Symbol.toStringTag]: { value: "PromiseTypes", configurable: true },
  });
  $webidl2js.makeEnumerable(PromiseTypes, $enumerableStaticMembers);
  ctorRegistry[interfaceName] = PromiseTypes;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: PromiseTypes,
  });
};

const Impl = require("../implementations/PromiseTypes.js");
