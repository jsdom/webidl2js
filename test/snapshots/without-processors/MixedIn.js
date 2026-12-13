"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = ["mixedInOp", "ifaceMixinOp", "mixedInAttr", "ifaceMixinAttr"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "MixedIn";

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
  throw new globalObject.TypeError(`${context} is not of type 'MixedIn'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["MixedIn"].prototype;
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
  class MixedIn {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    mixedInOp() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "mixedInOp");
      return $impl.mixedInOp();
    }

    ifaceMixinOp() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "ifaceMixinOp");
      return $impl.ifaceMixinOp();
    }

    get mixedInAttr() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get mixedInAttr");
      return $impl["mixedInAttr"];
    }

    set mixedInAttr(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set mixedInAttr");

      V = $conversions["DOMString"](V, {
        context: `Failed to set the 'mixedInAttr' property on 'MixedIn': The provided value`,
        globals: globalObject,
      });

      $impl["mixedInAttr"] = V;
    }

    get ifaceMixinAttr() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get ifaceMixinAttr");
      return $impl["ifaceMixinAttr"];
    }

    set ifaceMixinAttr(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set ifaceMixinAttr");

      V = $conversions["DOMString"](V, {
        context: `Failed to set the 'ifaceMixinAttr' property on 'MixedIn': The provided value`,
        globals: globalObject,
      });

      $impl["ifaceMixinAttr"] = V;
    }
  }
  $webidl2js.makeEnumerable(MixedIn.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(MixedIn.prototype, {
    [Symbol.toStringTag]: { value: "MixedIn", configurable: true },
    mixedInConst: { value: 43, enumerable: true },
    ifaceMixinConst: { value: 42, enumerable: true },
  });
  Object.defineProperties(MixedIn, {
    mixedInConst: { value: 43, enumerable: true },
    ifaceMixinConst: { value: 42, enumerable: true },
  });
  ctorRegistry[interfaceName] = MixedIn;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: MixedIn,
  });
};

const Impl = require("../implementations/MixedIn.js");
