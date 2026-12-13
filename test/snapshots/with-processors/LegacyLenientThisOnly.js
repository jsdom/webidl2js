"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = ["value"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "LegacyLenientThisOnly";

const $interfaceDescriptor = $webidl2js.createInterfaceDescriptor();
exports.interfaceDescriptor = $interfaceDescriptor;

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
  throw new globalObject.TypeError(`${context} is not of type 'LegacyLenientThisOnly'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["LegacyLenientThisOnly"].prototype;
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
  class LegacyLenientThisOnly {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    get value() {
      const $impl = $webidl2js.implForWrapperWithInterface(
        this ?? globalObject,
        $interfaceDescriptor,
      );
      if ($impl === null) {
        return;
      }

      return $impl["value"];
    }

    set value(V) {
      const $impl = $webidl2js.implForWrapperWithInterface(
        this ?? globalObject,
        $interfaceDescriptor,
      );
      if ($impl === null) {
        return;
      }

      V = $conversions["DOMString"](V, {
        context: `Failed to set the 'value' property on 'LegacyLenientThisOnly': The provided value`,
        globals: globalObject,
      });

      $impl["value"] = V;
    }
  }
  $webidl2js.makeEnumerable(LegacyLenientThisOnly.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(LegacyLenientThisOnly.prototype, {
    [Symbol.toStringTag]: { value: "LegacyLenientThisOnly", configurable: true },
  });
  ctorRegistry[interfaceName] = LegacyLenientThisOnly;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: LegacyLenientThisOnly,
  });
};

const Impl = require("../implementations/LegacyLenientThisOnly.js");
