"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = ["keys", "values", "entries"];
const newObjectInRealm = $webidl2js.newObjectInRealm;
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "BrandCheckAsyncIterable";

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
  throw new globalObject.TypeError(`${context} is not of type 'BrandCheckAsyncIterable'.`);
};

exports.createDefaultAsyncIterator = (globalObject, target, kind) => {
  const ctorRegistry = globalObject[ctorRegistrySymbol];
  const asyncIteratorPrototype = ctorRegistry["BrandCheckAsyncIterable AsyncIterator"];
  const iterator = Object.create(asyncIteratorPrototype);
  Object.defineProperty(iterator, $webidl2js.iterInternalSymbol, {
    value: { target, kind, ongoingPromise: null, isFinished: false },
    configurable: true,
  });
  return iterator;
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["BrandCheckAsyncIterable"].prototype;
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

exports._internalSetup = (wrapper, globalObject) => {};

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

const exposed = new Set(["Window"]);

exports.install = (globalObject, globalNames) => {
  if (!globalNames.some((globalName) => exposed.has(globalName))) {
    return;
  }

  const ctorRegistry = $webidl2js.initCtorRegistry(globalObject);
  class BrandCheckAsyncIterable {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    keys() {
      const $impl = $requireImpl(this, globalObject, "keys");

      const args = [];
      if (arguments[0] !== undefined) {
        args[0] = arguments[0];
        args[0] = $conversions["unsigned long"](args[0], {
          context: `Failed to execute 'keys' on 'BrandCheckAsyncIterable': parameter 1`,
          globals: globalObject,
        });
      } else {
        args[0] = 0;
      }

      const asyncIterator = exports.createDefaultAsyncIterator(globalObject, $impl, "key");
      if ($impl[$webidl2js.asyncIteratorInit]) {
        $impl[$webidl2js.asyncIteratorInit](asyncIterator, args);
      }
      return asyncIterator;
    }

    values() {
      const $impl = $requireImpl(this, globalObject, "values");

      const args = [];
      if (arguments[0] !== undefined) {
        args[0] = arguments[0];
        args[0] = $conversions["unsigned long"](args[0], {
          context: `Failed to execute 'values' on 'BrandCheckAsyncIterable': parameter 1`,
          globals: globalObject,
        });
      } else {
        args[0] = 0;
      }

      const asyncIterator = exports.createDefaultAsyncIterator(globalObject, $impl, "value");
      if ($impl[$webidl2js.asyncIteratorInit]) {
        $impl[$webidl2js.asyncIteratorInit](asyncIterator, args);
      }
      return asyncIterator;
    }

    entries() {
      const $impl = $requireImpl(this, globalObject, "entries");

      const args = [];
      if (arguments[0] !== undefined) {
        args[0] = arguments[0];
        args[0] = $conversions["unsigned long"](args[0], {
          context: `Failed to execute 'entries' on 'BrandCheckAsyncIterable': parameter 1`,
          globals: globalObject,
        });
      } else {
        args[0] = 0;
      }

      const asyncIterator = exports.createDefaultAsyncIterator(globalObject, $impl, "key+value");
      if ($impl[$webidl2js.asyncIteratorInit]) {
        $impl[$webidl2js.asyncIteratorInit](asyncIterator, args);
      }
      return asyncIterator;
    }
  }
  $webidl2js.makeEnumerable(BrandCheckAsyncIterable.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(BrandCheckAsyncIterable.prototype, {
    [Symbol.toStringTag]: { value: "BrandCheckAsyncIterable", configurable: true },
    [Symbol.asyncIterator]: {
      value: BrandCheckAsyncIterable.prototype.entries,
      configurable: true,
      writable: true,
    },
  });
  ctorRegistry[interfaceName] = BrandCheckAsyncIterable;

  ctorRegistry["BrandCheckAsyncIterable AsyncIterator"] = Object.create(
    ctorRegistry["%AsyncIteratorPrototype%"],
    {
      [Symbol.toStringTag]: {
        value: "BrandCheckAsyncIterable AsyncIterator",
        configurable: true,
      },
    },
  );
  $webidl2js.define(ctorRegistry["BrandCheckAsyncIterable AsyncIterator"], {
    next() {
      const internal = this && this[$webidl2js.iterInternalSymbol];
      if (!internal) {
        return globalObject.Promise.reject(
          new globalObject.TypeError(
            "next() called on a value that is not a BrandCheckAsyncIterable async iterator object",
          ),
        );
      }

      const nextSteps = () => {
        if (internal.isFinished) {
          return globalObject.Promise.resolve(
            newObjectInRealm(globalObject, { value: undefined, done: true }),
          );
        }

        const nextPromise = internal.target[$webidl2js.asyncIteratorNext](this);
        return nextPromise.then(
          (next) => {
            internal.ongoingPromise = null;
            if (next === $webidl2js.asyncIteratorEOI) {
              internal.isFinished = true;
              return newObjectInRealm(globalObject, { value: undefined, done: true });
            }
            return newObjectInRealm(
              globalObject,
              $webidl2js.iteratorResult(next.map($webidl2js.tryWrapperForImpl), internal.kind),
            );
          },
          (reason) => {
            internal.ongoingPromise = null;
            internal.isFinished = true;
            throw reason;
          },
        );
      };

      internal.ongoingPromise = internal.ongoingPromise
        ? internal.ongoingPromise.then(nextSteps, nextSteps)
        : nextSteps();
      return internal.ongoingPromise;
    },

    return(value) {
      const internal = this && this[$webidl2js.iterInternalSymbol];
      if (!internal) {
        return globalObject.Promise.reject(
          new globalObject.TypeError(
            "return() called on a value that is not a BrandCheckAsyncIterable async iterator object",
          ),
        );
      }

      const returnSteps = () => {
        if (internal.isFinished) {
          return globalObject.Promise.resolve(
            newObjectInRealm(globalObject, { value, done: true }),
          );
        }
        internal.isFinished = true;

        return internal.target[$webidl2js.asyncIteratorReturn](this, value);
      };

      internal.ongoingPromise = internal.ongoingPromise
        ? internal.ongoingPromise.then(returnSteps, returnSteps)
        : returnSteps();
      return internal.ongoingPromise.then(() =>
        newObjectInRealm(globalObject, { value, done: true }),
      );
    },
  });

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: BrandCheckAsyncIterable,
  });
};

const Impl = require("../implementations/BrandCheckAsyncIterable.js");
