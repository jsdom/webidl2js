"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const RequestDestination = require("./RequestDestination.js");
const $enumerablePrototypeMembers = ["op", "attr"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "Enum";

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
  throw new globalObject.TypeError(`${context} is not of type 'Enum'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["Enum"].prototype;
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
  class Enum {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    op(destination) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "op");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'op' on 'Enum': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = RequestDestination.convert(globalObject, curArg, {
          context: `Failed to execute 'op' on 'Enum': parameter 1`,
        });
        args.push(curArg);
      }
      return $impl.op(...args);
    }

    get attr() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get attr");
      return $webidl2js.tryWrapperForImpl($impl["attr"]);
    }

    set attr(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set attr");

      V = `${V}`;
      if (!RequestDestination.enumerationValues.has(V)) {
        return;
      }

      $impl["attr"] = V;
    }
  }
  $webidl2js.makeEnumerable(Enum.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(Enum.prototype, {
    [Symbol.toStringTag]: { value: "Enum", configurable: true },
  });
  ctorRegistry[interfaceName] = Enum;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: Enum,
  });
};

const Impl = require("../implementations/Enum.js");
