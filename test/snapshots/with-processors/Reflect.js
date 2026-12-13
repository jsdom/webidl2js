"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const whatwg_url = require("whatwg-url");
const USVStringwebidl_conversions = require("webidl-conversions").USVString;
const $enumerablePrototypeMembers = [
  "reflectedBoolean",
  "reflectedDOMString",
  "reflectedLong",
  "reflectedUnsignedLong",
  "reflectedUSVStringURL",
  "reflectionTest",
  "withUnderscore",
];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "Reflect";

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
  throw new globalObject.TypeError(`${context} is not of type 'Reflect'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["Reflect"].prototype;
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
  class Reflect {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    get reflectedBoolean() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get reflectedBoolean");
      return $impl.hasAttributeNS(null, "reflectedboolean");
    }

    set reflectedBoolean(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set reflectedBoolean");

      V = $conversions["boolean"](V, {
        context: `Failed to set the 'reflectedBoolean' property on 'Reflect': The provided value`,
        globals: globalObject,
      });

      if (V) {
        $impl.setAttributeNS(null, "reflectedboolean", "");
      } else {
        $impl.removeAttributeNS(null, "reflectedboolean");
      }
    }

    get reflectedDOMString() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get reflectedDOMString");

      const value = $impl.getAttributeNS(null, "reflecteddomstring");
      return value === null ? "" : value;
    }

    set reflectedDOMString(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set reflectedDOMString");

      V = $conversions["DOMString"](V, {
        context: `Failed to set the 'reflectedDOMString' property on 'Reflect': The provided value`,
        globals: globalObject,
      });

      $impl.setAttributeNS(null, "reflecteddomstring", V);
    }

    get reflectedLong() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get reflectedLong");

      const value = parseInt($impl.getAttributeNS(null, "reflectedlong"));
      return isNaN(value) || value < -2147483648 || value > 2147483647 ? 0 : value;
    }

    set reflectedLong(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set reflectedLong");

      V = $conversions["long"](V, {
        context: `Failed to set the 'reflectedLong' property on 'Reflect': The provided value`,
        globals: globalObject,
      });

      $impl.setAttributeNS(null, "reflectedlong", String(V));
    }

    get reflectedUnsignedLong() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get reflectedUnsignedLong");

      const value = parseInt($impl.getAttributeNS(null, "reflectedunsignedlong"));
      return isNaN(value) || value < 0 || value > 2147483647 ? 0 : value;
    }

    set reflectedUnsignedLong(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set reflectedUnsignedLong");

      V = $conversions["unsigned long"](V, {
        context: `Failed to set the 'reflectedUnsignedLong' property on 'Reflect': The provided value`,
        globals: globalObject,
      });

      $impl.setAttributeNS(null, "reflectedunsignedlong", String(V > 2147483647 ? 0 : V));
    }

    get reflectedUSVStringURL() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get reflectedUSVStringURL");

      const value = $impl.getAttributeNS(null, "reflectedusvstringurl");
      if (value === null) {
        return "";
      }
      const urlRecord = whatwg_url.parseURL(value, { baseURL: "http://localhost:8080/" });
      return urlRecord === null
        ? USVStringwebidl_conversions(value)
        : whatwg_url.serializeURL(urlRecord);
    }

    set reflectedUSVStringURL(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set reflectedUSVStringURL");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'reflectedUSVStringURL' property on 'Reflect': The provided value`,
        globals: globalObject,
      });

      $impl.setAttributeNS(null, "reflectedusvstringurl", V);
    }

    get reflectionTest() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get reflectionTest");

      const value = $impl.getAttributeNS(null, "reflection");
      return value === null ? "" : value;
    }

    set reflectionTest(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set reflectionTest");

      V = $conversions["DOMString"](V, {
        context: `Failed to set the 'reflectionTest' property on 'Reflect': The provided value`,
        globals: globalObject,
      });

      $impl.setAttributeNS(null, "reflection", V);
    }

    get withUnderscore() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get withUnderscore");

      const value = $impl.getAttributeNS(null, "with-underscore");
      return value === null ? "" : value;
    }

    set withUnderscore(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set withUnderscore");

      V = $conversions["DOMString"](V, {
        context: `Failed to set the 'withUnderscore' property on 'Reflect': The provided value`,
        globals: globalObject,
      });

      $impl.setAttributeNS(null, "with-underscore", V);
    }
  }
  $webidl2js.makeEnumerable(Reflect.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(Reflect.prototype, {
    [Symbol.toStringTag]: { value: "Reflect", configurable: true },
  });
  ctorRegistry[interfaceName] = Reflect;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: Reflect,
  });
};

const Impl = require("../implementations/Reflect.js");
