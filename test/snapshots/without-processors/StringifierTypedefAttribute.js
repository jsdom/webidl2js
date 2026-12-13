"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = ["mediaText", "toString"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "StringifierTypedefAttribute";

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
  throw new globalObject.TypeError(`${context} is not of type 'StringifierTypedefAttribute'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["StringifierTypedefAttribute"].prototype;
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
  class StringifierTypedefAttribute {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    get mediaText() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get mediaText");
      return $webidl2js.tryWrapperForImpl($impl["mediaText"]);
    }

    set mediaText(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set mediaText");

      V = $conversions["DOMString"](V, {
        context: `Failed to set the 'mediaText' property on 'StringifierTypedefAttribute': The provided value`,
        globals: globalObject,
        treatNullAsEmptyString: true,
      });

      $impl["mediaText"] = V;
    }

    toString() {
      const $impl = $requireImpl(this, globalObject, "toString");

      return $webidl2js.tryWrapperForImpl($impl["mediaText"]);
    }
  }
  $webidl2js.makeEnumerable(StringifierTypedefAttribute.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(StringifierTypedefAttribute.prototype, {
    [Symbol.toStringTag]: { value: "StringifierTypedefAttribute", configurable: true },
  });
  ctorRegistry[interfaceName] = StringifierTypedefAttribute;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: StringifierTypedefAttribute,
  });
};

const Impl = require("../implementations/StringifierTypedefAttribute.js");
