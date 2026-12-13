"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const Dictionary = require("./Dictionary.js");
const $enumerablePrototypeMembers = ["op"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "DictionaryConvert";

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
  throw new globalObject.TypeError(`${context} is not of type 'DictionaryConvert'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["DictionaryConvert"].prototype;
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
  class DictionaryConvert {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    op() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "op");
      const args = [];
      {
        let curArg = arguments[0];
        if (curArg !== undefined) {
          curArg = $conversions["DOMString"](curArg, {
            context: `Failed to execute 'op' on 'DictionaryConvert': parameter 1`,
            globals: globalObject,
          });
        }
        args.push(curArg);
      }
      {
        let curArg = arguments[1];
        curArg = Dictionary.convert(globalObject, curArg, {
          context: `Failed to execute 'op' on 'DictionaryConvert': parameter 2`,
        });
        args.push(curArg);
      }
      return $impl.op(...args);
    }
  }
  $webidl2js.makeEnumerable(DictionaryConvert.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(DictionaryConvert.prototype, {
    [Symbol.toStringTag]: { value: "DictionaryConvert", configurable: true },
  });
  ctorRegistry[interfaceName] = DictionaryConvert;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: DictionaryConvert,
  });
};

const Impl = require("../implementations/DictionaryConvert.js");
