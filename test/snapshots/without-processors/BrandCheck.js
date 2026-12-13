"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = ["childMethod", "shadow", "objectUnion"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;
const BrandCheckParent = require("./BrandCheckParent.js");

const interfaceName = "BrandCheck";

const $interfaceDescriptor = $webidl2js.createInterfaceDescriptor(
  () => BrandCheckParent.interfaceDescriptor,
);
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
  throw new globalObject.TypeError(`${context} is not of type 'BrandCheck'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["BrandCheck"].prototype;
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

exports._internalSetup = (wrapper, globalObject) => {
  BrandCheckParent._internalSetup(wrapper, globalObject);
};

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
  class BrandCheck extends globalObject.BrandCheckParent {
    constructor() {
      return exports.setup(Object.create(new.target.prototype), globalObject, undefined);
    }

    childMethod() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "childMethod");
      return $impl.childMethod();
    }

    shadow(interfaceDescriptor) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "shadow");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'shadow' on 'BrandCheck': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $conversions["any"](curArg, {
          context: `Failed to execute 'shadow' on 'BrandCheck': parameter 1`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      return $impl.shadow(...args);
    }

    objectUnion(value) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "objectUnion");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'objectUnion' on 'BrandCheck': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if ($webidl2js.isObject(curArg)) {
          curArg = $webidl2js.tryImplForWrapper(curArg);
        } else if (typeof curArg === "number") {
          curArg = $conversions["double"](curArg, {
            context: `Failed to execute 'objectUnion' on 'BrandCheck': parameter 1`,
            globals: globalObject,
          });
        } else {
          curArg = $conversions["double"](curArg, {
            context: `Failed to execute 'objectUnion' on 'BrandCheck': parameter 1`,
            globals: globalObject,
          });
        }
        args.push(curArg);
      }
      return $impl.objectUnion(...args);
    }
  }
  $webidl2js.makeEnumerable(BrandCheck.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(BrandCheck.prototype, {
    [Symbol.toStringTag]: { value: "BrandCheck", configurable: true },
  });
  ctorRegistry[interfaceName] = BrandCheck;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: BrandCheck,
  });
};

const Impl = require("../implementations/BrandCheck.js");
