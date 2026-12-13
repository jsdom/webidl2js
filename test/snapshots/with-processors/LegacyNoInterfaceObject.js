"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = ["def", "abc"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "LegacyNoInterfaceObject";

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
  throw new globalObject.TypeError(`${context} is not of type 'LegacyNoInterfaceObject'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["LegacyNoInterfaceObject"].prototype;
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
  class LegacyNoInterfaceObject {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    def() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "def");
      return $impl.def();
    }

    get abc() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get abc");
      return $impl["abc"];
    }

    set abc(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set abc");

      V = $conversions["DOMString"](V, {
        context: `Failed to set the 'abc' property on 'LegacyNoInterfaceObject': The provided value`,
        globals: globalObject,
      });

      $impl["abc"] = V;
    }
  }
  delete LegacyNoInterfaceObject.constructor;
  $webidl2js.makeEnumerable(LegacyNoInterfaceObject.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(LegacyNoInterfaceObject.prototype, {
    [Symbol.toStringTag]: { value: "LegacyNoInterfaceObject", configurable: true },
  });
  ctorRegistry[interfaceName] = LegacyNoInterfaceObject;
};

const Impl = require("../implementations/LegacyNoInterfaceObject.js");
