"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = [
  "toJSON",
  "text",
  "enumValue",
  "inherited",
  "interfaceUnion",
  "sequenceValue",
  "frozenEnums",
  "recordValue",
  "dictionaryValue",
  "recursiveDictionary",
  "nonJSONInterface",
  "nonJSONStatic",
  "nonJSONDictionary",
  "nonJSONRecursiveDictionary",
  "nonJSONSequence",
  "nonJSONFrozenArray",
  "nonJSONRecord",
  "nonJSONCallbackInterface",
  "buffer",
];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "DefaultToJSONTypes";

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
  throw new globalObject.TypeError(`${context} is not of type 'DefaultToJSONTypes'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["DefaultToJSONTypes"].prototype;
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
  class DefaultToJSONTypes {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    toJSON() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "toJSON");
      return $webidl2js.newObjectInRealm(globalObject, {
        text: $webidl2js.tryWrapperForImpl($impl["text"]),
        enumValue: $webidl2js.tryWrapperForImpl($impl["enumValue"]),
        inherited: $webidl2js.tryWrapperForImpl($impl["inherited"]),
        interfaceUnion: $webidl2js.tryWrapperForImpl($impl["interfaceUnion"]),
        sequenceValue: $webidl2js.tryWrapperForImpl($impl["sequenceValue"]),
        frozenEnums: $webidl2js.tryWrapperForImpl($impl["frozenEnums"]),
        recordValue: $webidl2js.tryWrapperForImpl($impl["recordValue"]),
        dictionaryValue: $webidl2js.tryWrapperForImpl($impl["dictionaryValue"]),
        recursiveDictionary: $webidl2js.tryWrapperForImpl($impl["recursiveDictionary"]),
      });
    }

    get text() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get text");
      return $webidl2js.tryWrapperForImpl($impl["text"]);
    }

    get enumValue() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get enumValue");
      return $webidl2js.tryWrapperForImpl($impl["enumValue"]);
    }

    get inherited() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get inherited");
      return $webidl2js.tryWrapperForImpl($impl["inherited"]);
    }

    get interfaceUnion() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get interfaceUnion");
      return $webidl2js.tryWrapperForImpl($impl["interfaceUnion"]);
    }

    get sequenceValue() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get sequenceValue");
      return $webidl2js.tryWrapperForImpl($impl["sequenceValue"]);
    }

    get frozenEnums() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get frozenEnums");
      return $webidl2js.tryWrapperForImpl($impl["frozenEnums"]);
    }

    get recordValue() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get recordValue");
      return $webidl2js.tryWrapperForImpl($impl["recordValue"]);
    }

    get dictionaryValue() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get dictionaryValue");
      return $webidl2js.tryWrapperForImpl($impl["dictionaryValue"]);
    }

    get recursiveDictionary() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get recursiveDictionary");
      return $webidl2js.tryWrapperForImpl($impl["recursiveDictionary"]);
    }

    get nonJSONInterface() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get nonJSONInterface");
      return $webidl2js.tryWrapperForImpl($impl["nonJSONInterface"]);
    }

    get nonJSONStatic() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get nonJSONStatic");
      return $webidl2js.tryWrapperForImpl($impl["nonJSONStatic"]);
    }

    get nonJSONDictionary() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get nonJSONDictionary");
      return $webidl2js.tryWrapperForImpl($impl["nonJSONDictionary"]);
    }

    get nonJSONRecursiveDictionary() {
      const $impl = $requireImpl(
        this ?? globalObject,
        globalObject,
        "get nonJSONRecursiveDictionary",
      );
      return $webidl2js.tryWrapperForImpl($impl["nonJSONRecursiveDictionary"]);
    }

    get nonJSONSequence() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get nonJSONSequence");
      return $webidl2js.tryWrapperForImpl($impl["nonJSONSequence"]);
    }

    get nonJSONFrozenArray() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get nonJSONFrozenArray");
      return $webidl2js.tryWrapperForImpl($impl["nonJSONFrozenArray"]);
    }

    get nonJSONRecord() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get nonJSONRecord");
      return $webidl2js.tryWrapperForImpl($impl["nonJSONRecord"]);
    }

    get nonJSONCallbackInterface() {
      const $impl = $requireImpl(
        this ?? globalObject,
        globalObject,
        "get nonJSONCallbackInterface",
      );
      return $webidl2js.tryWrapperForImpl($impl["nonJSONCallbackInterface"]);
    }

    get buffer() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get buffer");
      return $impl["buffer"];
    }
  }
  $webidl2js.makeEnumerable(DefaultToJSONTypes.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(DefaultToJSONTypes.prototype, {
    [Symbol.toStringTag]: { value: "DefaultToJSONTypes", configurable: true },
  });
  ctorRegistry[interfaceName] = DefaultToJSONTypes;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: DefaultToJSONTypes,
  });
};

const Impl = require("../implementations/DefaultToJSONTypes.js");
