"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = [
  "lenientSetter",
  "lenientThisSetter",
  "lenientThis",
  "readonlyLenientThis",
  "replaceableLenientThis",
];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "LegacyLenientAttributes";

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
  throw new globalObject.TypeError(`${context} is not of type 'LegacyLenientAttributes'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["LegacyLenientAttributes"].prototype;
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
  class LegacyLenientAttributes {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    get lenientSetter() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get lenientSetter");
      return $impl["lenientSetter"];
    }

    set lenientSetter(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set lenientSetter");
    }

    get lenientThisSetter() {
      const $impl = $webidl2js.implForWrapperWithInterface(
        this ?? globalObject,
        $interfaceDescriptor,
      );
      if ($impl === null) {
        return;
      }

      return $impl["lenientThisSetter"];
    }

    set lenientThisSetter(V) {}

    get lenientThis() {
      const $impl = $webidl2js.implForWrapperWithInterface(
        this ?? globalObject,
        $interfaceDescriptor,
      );
      if ($impl === null) {
        return;
      }

      return $impl["lenientThis"];
    }

    set lenientThis(V) {
      const $impl = $webidl2js.implForWrapperWithInterface(
        this ?? globalObject,
        $interfaceDescriptor,
      );
      if ($impl === null) {
        return;
      }

      V = $conversions["DOMString"](V, {
        context: `Failed to set the 'lenientThis' property on 'LegacyLenientAttributes': The provided value`,
        globals: globalObject,
      });

      $impl["lenientThis"] = V;
    }

    get readonlyLenientThis() {
      const $impl = $webidl2js.implForWrapperWithInterface(
        this ?? globalObject,
        $interfaceDescriptor,
      );
      if ($impl === null) {
        return;
      }

      return $impl["readonlyLenientThis"];
    }

    get replaceableLenientThis() {
      const $impl = $webidl2js.implForWrapperWithInterface(
        this ?? globalObject,
        $interfaceDescriptor,
      );
      if ($impl === null) {
        return;
      }

      return $impl["replaceableLenientThis"];
    }

    set replaceableLenientThis(V) {
      const esValue = this ?? globalObject;

      Object.defineProperty(esValue, "replaceableLenientThis", {
        configurable: true,
        enumerable: true,
        value: V,
        writable: true,
      });
    }
  }
  $webidl2js.makeEnumerable(LegacyLenientAttributes.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(LegacyLenientAttributes.prototype, {
    [Symbol.toStringTag]: { value: "LegacyLenientAttributes", configurable: true },
  });
  ctorRegistry[interfaceName] = LegacyLenientAttributes;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: LegacyLenientAttributes,
  });
};

const Impl = require("../implementations/LegacyLenientAttributes.js");
