"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = ["unscopableOperation", "unscopableTest", "unscopableMixin"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "Unscopable";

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
  throw new globalObject.TypeError(`${context} is not of type 'Unscopable'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["Unscopable"].prototype;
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
  class Unscopable {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    unscopableOperation() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "unscopableOperation");
      return $impl.unscopableOperation();
    }

    get unscopableTest() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get unscopableTest");
      return $impl["unscopableTest"];
    }

    set unscopableTest(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set unscopableTest");

      V = $conversions["boolean"](V, {
        context: `Failed to set the 'unscopableTest' property on 'Unscopable': The provided value`,
        globals: globalObject,
      });

      $impl["unscopableTest"] = V;
    }

    get unscopableMixin() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get unscopableMixin");
      return $impl["unscopableMixin"];
    }

    set unscopableMixin(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set unscopableMixin");

      V = $conversions["boolean"](V, {
        context: `Failed to set the 'unscopableMixin' property on 'Unscopable': The provided value`,
        globals: globalObject,
      });

      $impl["unscopableMixin"] = V;
    }
  }
  $webidl2js.makeEnumerable(Unscopable.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(Unscopable.prototype, {
    [Symbol.toStringTag]: { value: "Unscopable", configurable: true },
    [Symbol.unscopables]: {
      value: {
        unscopableTest: true,
        unscopableOperation: true,
        unscopableMixin: true,
        __proto__: null,
      },
      configurable: true,
    },
  });
  ctorRegistry[interfaceName] = Unscopable;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: Unscopable,
  });
};

const Impl = require("../implementations/Unscopable.js");
