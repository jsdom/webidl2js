"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const URL = require("./URL.js");
const $enumerablePrototypeMembers = ["item", "setItem"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "NamedIndexedSetter";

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
  throw new globalObject.TypeError(`${context} is not of type 'NamedIndexedSetter'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["NamedIndexedSetter"].prototype;
  }

  return Object.create(proto);
}

function makeProxy(wrapper, impl, globalObject) {
  let proxyHandler = proxyHandlerCache.get(globalObject);
  if (proxyHandler === undefined) {
    proxyHandler = new ProxyHandler(globalObject);
    proxyHandlerCache.set(globalObject, proxyHandler);
  }
  // The target needs an implementation for proxy traps, but only the final proxy gets the interface brand.
  $webidl2js.registerWrapper(wrapper, impl, undefined);
  return new Proxy(wrapper, proxyHandler);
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

  wrapper = makeProxy(wrapper, impl, globalObject);

  $webidl2js.registerWrapper(wrapper, impl, $interfaceDescriptor);
  impl[$webidl2js.wrapperSymbol] = wrapper;
  if (Impl.init) {
    Impl.init(impl);
  }
  return wrapper;
};

exports.new = (globalObject, newTarget) => {
  let wrapper = makeWrapper(globalObject, newTarget);

  exports._internalSetup(wrapper, globalObject);
  const impl = Object.create(Impl.implementation.prototype);

  wrapper = makeProxy(wrapper, impl, globalObject);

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
  class NamedIndexedSetter {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    item(index) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "item");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'item' on 'NamedIndexedSetter': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $conversions["unsigned long"](curArg, {
          context: `Failed to execute 'item' on 'NamedIndexedSetter': parameter 1`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      return $webidl2js.tryWrapperForImpl($impl.item(...args));
    }

    setItem(index, value) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "setItem");
      if (arguments.length < 2) {
        throw new globalObject.TypeError(
          `Failed to execute 'setItem' on 'NamedIndexedSetter': 2 arguments required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $conversions["unsigned long"](curArg, {
          context: `Failed to execute 'setItem' on 'NamedIndexedSetter': parameter 1`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      {
        let curArg = arguments[1];
        curArg = URL.convert(globalObject, curArg, {
          context: `Failed to execute 'setItem' on 'NamedIndexedSetter': parameter 2`,
        });
        args.push(curArg);
      }
      return $impl.setItem(...args);
    }
  }
  $webidl2js.makeEnumerable(NamedIndexedSetter.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(NamedIndexedSetter.prototype, {
    [Symbol.toStringTag]: { value: "NamedIndexedSetter", configurable: true },
    [Symbol.iterator]: {
      value: globalObject.Array.prototype[Symbol.iterator],
      configurable: true,
      writable: true,
    },
  });
  ctorRegistry[interfaceName] = NamedIndexedSetter;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: NamedIndexedSetter,
  });
};

const proxyHandlerCache = new WeakMap();
class ProxyHandler {
  constructor(globalObject) {
    this._globalObject = globalObject;
  }

  get(target, P, receiver) {
    if (typeof P === "symbol") {
      return Reflect.get(target, P, receiver);
    }
    const impl = $webidl2js.implForWrapper(target);

    if ($webidl2js.isArrayIndexPropName(P)) {
      const index = P >>> 0;

      const indexedValue = impl.item(index);
      if (indexedValue !== null) {
        return $webidl2js.tryWrapperForImpl(indexedValue);
      }
    }

    return Reflect.get(target, P, receiver);
  }

  has(target, P) {
    if (typeof P === "symbol") {
      return Reflect.has(target, P);
    }
    const desc = this.getOwnPropertyDescriptor(target, P);
    if (desc !== undefined) {
      return true;
    }
    const parent = Object.getPrototypeOf(target);
    if (parent !== null) {
      return Reflect.has(parent, P);
    }
    return false;
  }

  ownKeys(target) {
    const impl = $webidl2js.implForWrapper(target);
    const keys = new Set();

    for (const key of impl[$webidl2js.supportedPropertyIndices]) {
      keys.add(`${key}`);
    }

    for (const key of Reflect.ownKeys(target)) {
      keys.add(key);
    }
    return [...keys];
  }

  getOwnPropertyDescriptor(target, P) {
    if (typeof P === "symbol") {
      return Reflect.getOwnPropertyDescriptor(target, P);
    }
    const impl = $webidl2js.implForWrapper(target);

    if ($webidl2js.isArrayIndexPropName(P)) {
      const index = P >>> 0;

      const indexedValue = impl.item(index);
      if (indexedValue !== null) {
        return {
          writable: true,
          enumerable: true,
          configurable: true,
          value: $webidl2js.tryWrapperForImpl(indexedValue),
        };
      }
    }

    return Reflect.getOwnPropertyDescriptor(target, P);
  }

  set(target, P, V, receiver) {
    if (typeof P === "symbol") {
      return Reflect.set(target, P, V, receiver);
    }
    const impl = $webidl2js.implForWrapper(target);
    // The `receiver` argument refers to the Proxy exotic object or an object
    // that inherits from it, whereas `target` refers to the Proxy target:
    if ($webidl2js.wrapperForImpl(impl) === receiver) {
      const globalObject = this._globalObject;

      if ($webidl2js.isArrayIndexPropName(P)) {
        const index = P >>> 0;
        let indexedValue = V;

        indexedValue = URL.convert(globalObject, indexedValue, {
          context: `Failed to set the ${index} property on 'NamedIndexedSetter': The provided value`,
        });

        impl.setItem(index, indexedValue);

        return true;
      }
    }
    let ownDesc;

    if ($webidl2js.isArrayIndexPropName(P)) {
      const index = P >>> 0;
      const indexedValue = impl.item(index);
      if (indexedValue !== null) {
        ownDesc = {
          writable: true,
          enumerable: true,
          configurable: true,
          value: $webidl2js.tryWrapperForImpl(indexedValue),
        };
      }
    }

    if (ownDesc === undefined) {
      ownDesc = Reflect.getOwnPropertyDescriptor(target, P);
    }
    return $webidl2js.ordinarySetWithOwnDescriptor(target, P, V, receiver, ownDesc);
  }

  defineProperty(target, P, desc) {
    if (typeof P === "symbol") {
      return Reflect.defineProperty(target, P, desc);
    }
    const impl = $webidl2js.implForWrapper(target);

    const globalObject = this._globalObject;

    if ($webidl2js.isArrayIndexPropName(P)) {
      if (desc.get || desc.set) {
        return false;
      }

      const index = P >>> 0;
      let indexedValue = desc.value;

      indexedValue = URL.convert(globalObject, indexedValue, {
        context: `Failed to set the ${index} property on 'NamedIndexedSetter': The provided value`,
      });

      impl.setItem(index, indexedValue);

      return true;
    }

    return Reflect.defineProperty(target, P, desc);
  }

  deleteProperty(target, P) {
    if (typeof P === "symbol") {
      return Reflect.deleteProperty(target, P);
    }
    const impl = $webidl2js.implForWrapper(target);

    const globalObject = this._globalObject;

    if ($webidl2js.isArrayIndexPropName(P)) {
      const index = P >>> 0;
      return !(impl.item(index) !== null);
    }

    return Reflect.deleteProperty(target, P);
  }

  preventExtensions() {
    return false;
  }
}

const Impl = require("../implementations/NamedIndexedSetter.js");
