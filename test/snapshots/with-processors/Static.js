"use strict";

const conversions = require("webidl-conversions");
const utils = require("./utils.js");

const $enumerablePrototypeMembers = ["def", "abc"];
const $enumerableStaticMembers = ["def", "abc"];
const ctorRegistrySymbol = utils.ctorRegistrySymbol;

const interfaceName = "Static";

const $interfaceDescriptor = utils.createInterfaceDescriptor();
exports.interfaceDescriptor = $interfaceDescriptor;

function $requireImpl(wrapper, globalObject, context) {
  return utils.requireImplForWrapper(
    wrapper,
    $interfaceDescriptor,
    globalObject,
    interfaceName,
    context,
  );
}

exports.is = (value) => {
  return utils.implForWrapperWithInterface(value, $interfaceDescriptor) !== null;
};
exports.isImpl = (value) => {
  return utils.isObject(value) && value instanceof Impl.implementation;
};
exports.convert = (globalObject, value, { context = "The provided value" } = {}) => {
  const impl = utils.implForWrapperWithInterface(value, $interfaceDescriptor);
  if (impl !== null) {
    return impl;
  }
  throw new globalObject.TypeError(`${context} is not of type 'Static'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!utils.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["Static"].prototype;
  }

  return Object.create(proto);
}

exports.create = (globalObject, constructorArgs, privateData) => {
  const wrapper = makeWrapper(globalObject);
  return exports.setup(wrapper, globalObject, constructorArgs, privateData);
};

exports.createImpl = (globalObject, constructorArgs, privateData) => {
  const wrapper = exports.create(globalObject, constructorArgs, privateData);
  return utils.implForWrapper(wrapper);
};

exports._internalSetup = (wrapper, globalObject) => {};

exports.setup = (wrapper, globalObject, constructorArgs = [], privateData = {}) => {
  privateData.wrapper = wrapper;

  exports._internalSetup(wrapper, globalObject);
  const impl = new Impl.implementation(globalObject, constructorArgs, privateData);

  utils.registerWrapper(wrapper, impl, $interfaceDescriptor);
  impl[utils.wrapperSymbol] = wrapper;
  if (Impl.init) {
    Impl.init(impl);
  }
  return wrapper;
};

exports.new = (globalObject, newTarget) => {
  const wrapper = makeWrapper(globalObject, newTarget);

  exports._internalSetup(wrapper, globalObject);
  const impl = Object.create(Impl.implementation.prototype);

  utils.registerWrapper(wrapper, impl, $interfaceDescriptor);
  impl[utils.wrapperSymbol] = wrapper;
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

  const ctorRegistry = utils.initCtorRegistry(globalObject);
  class Static {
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

      V = conversions["DOMString"](V, {
        context: `Failed to set the 'abc' property on 'Static': The provided value`,
        globals: globalObject,
      });

      $impl["abc"] = V;
    }

    static def() {
      return Impl.implementation.def();
    }

    static get abc() {
      return Impl.implementation["abc"];
    }

    static set abc(V) {
      V = conversions["DOMString"](V, {
        context: `Failed to set the 'abc' property on 'Static': The provided value`,
        globals: globalObject,
      });

      Impl.implementation["abc"] = V;
    }
  }
  utils.makeEnumerable(Static.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(Static.prototype, {
    [Symbol.toStringTag]: { value: "Static", configurable: true },
  });
  utils.makeEnumerable(Static, $enumerableStaticMembers);
  ctorRegistry[interfaceName] = Static;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: Static,
  });
};

const Impl = require("../implementations/Static.js");
