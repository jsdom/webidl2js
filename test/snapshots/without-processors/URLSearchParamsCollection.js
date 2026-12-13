"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = ["item", "namedItem", "length"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "URLSearchParamsCollection";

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
  throw new globalObject.TypeError(`${context} is not of type 'URLSearchParamsCollection'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["URLSearchParamsCollection"].prototype;
  }

  return Object.create(proto);
}

function makeProxy(wrapper, impl, globalObject, isOrdinary) {
  const handlers = proxyHandlerCache.get(globalObject);
  const proxyHandler = isOrdinary ? handlers.ordinary : handlers.other;
  // The target needs an implementation for proxy traps, but only the final proxy gets the interface brand.
  $webidl2js.registerWrapper(wrapper, impl, undefined);
  return new Proxy(wrapper, proxyHandler);
}

exports.create = (globalObject, constructorArgs, privateData) => {
  const wrapper = makeWrapper(globalObject);
  return setup(wrapper, globalObject, constructorArgs, privateData, true);
};

exports.createImpl = (globalObject, constructorArgs, privateData) => {
  const wrapper = exports.create(globalObject, constructorArgs, privateData);
  return $webidl2js.implForWrapper(wrapper);
};

exports._internalSetup = (wrapper, globalObject) => {};

const setup = (
  wrapper,
  globalObject,
  constructorArgs = [],
  privateData = {},
  isOrdinary = false,
) => {
  privateData.wrapper = wrapper;

  exports._internalSetup(wrapper, globalObject);
  const impl = new Impl.implementation(globalObject, constructorArgs, privateData);

  wrapper = makeProxy(wrapper, impl, globalObject, isOrdinary);

  $webidl2js.registerWrapper(wrapper, impl, $interfaceDescriptor);
  impl[$webidl2js.wrapperSymbol] = wrapper;
  if (Impl.init) {
    Impl.init(impl);
  }
  return wrapper;
};
exports.setup = setup;

exports.new = (globalObject, newTarget) => {
  let wrapper = makeWrapper(globalObject, newTarget);

  exports._internalSetup(wrapper, globalObject);
  const impl = Object.create(Impl.implementation.prototype);
  wrapper = makeProxy(wrapper, impl, globalObject, true);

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
  class URLSearchParamsCollection {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    item(index) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "item");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'item' on 'URLSearchParamsCollection': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $conversions["unsigned long"](curArg, {
          context: `Failed to execute 'item' on 'URLSearchParamsCollection': parameter 1`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      return $webidl2js.tryWrapperForImpl($impl.item(...args));
    }

    namedItem(name) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "namedItem");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'namedItem' on 'URLSearchParamsCollection': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $conversions["DOMString"](curArg, {
          context: `Failed to execute 'namedItem' on 'URLSearchParamsCollection': parameter 1`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      return $webidl2js.tryWrapperForImpl($impl.namedItem(...args));
    }

    get length() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get length");
      return $impl["length"];
    }
  }
  $webidl2js.makeEnumerable(URLSearchParamsCollection.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(URLSearchParamsCollection.prototype, {
    [Symbol.toStringTag]: { value: "URLSearchParamsCollection", configurable: true },
    [Symbol.iterator]: {
      value: globalObject.Array.prototype[Symbol.iterator],
      configurable: true,
      writable: true,
    },
  });
  ctorRegistry[interfaceName] = URLSearchParamsCollection;

  // Only internally created wrappers have targets known to be ordinary objects. Caller-supplied
  // wrappers passed to `setup()` can be proxies, so their handlers must not probe the target's prototype.
  proxyHandlerCache.set(globalObject, {
    ordinary: new ProxyHandler(globalObject, URLSearchParamsCollection.prototype),
    other: new ProxyHandler(globalObject, null),
  });

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: URLSearchParamsCollection,
  });
};

const proxyHandlerCache = new WeakMap();
class ProxyHandler {
  constructor(globalObject, interfacePrototype) {
    this._globalObject = globalObject;
    this._interfacePrototype = interfacePrototype;
  }

  get(target, P, receiver) {
    if (typeof P === "symbol") {
      return Reflect.get(target, P, receiver);
    }
    const impl = $webidl2js.implForWrapper(target);
    let ignoreNamedProps = false;

    if ($webidl2js.isArrayIndexPropName(P)) {
      const index = P >>> 0;

      const indexedValue = impl.item(index);
      if (indexedValue !== undefined) {
        return $webidl2js.tryWrapperForImpl(indexedValue);
      }

      ignoreNamedProps = true;
    }

    if (
      !ignoreNamedProps &&
      !(
        this._interfacePrototype !== null &&
        Object.getPrototypeOf(target) === this._interfacePrototype &&
        Object.hasOwn(this._interfacePrototype, P)
      )
    ) {
      const namedValue = impl.namedItem(P);
      if (namedValue !== null && !(P in target)) {
        return $webidl2js.tryWrapperForImpl(namedValue);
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

    for (const key of impl[$webidl2js.supportedPropertyNames]) {
      if (!(key in target)) {
        keys.add(`${key}`);
      }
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
    let ignoreNamedProps = false;

    if ($webidl2js.isArrayIndexPropName(P)) {
      const index = P >>> 0;

      const indexedValue = impl.item(index);
      if (indexedValue !== undefined) {
        return {
          writable: false,
          enumerable: true,
          configurable: true,
          value: $webidl2js.tryWrapperForImpl(indexedValue),
        };
      }

      ignoreNamedProps = true;
    }

    if (
      !ignoreNamedProps &&
      !(
        this._interfacePrototype !== null &&
        Object.getPrototypeOf(target) === this._interfacePrototype &&
        Object.hasOwn(this._interfacePrototype, P)
      )
    ) {
      const namedValue = impl.namedItem(P);
      if (namedValue !== null && !(P in target)) {
        return {
          writable: false,
          enumerable: false,
          configurable: true,
          value: $webidl2js.tryWrapperForImpl(namedValue),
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
    }
    let ownDesc;

    if ($webidl2js.isArrayIndexPropName(P)) {
      const index = P >>> 0;
      const indexedValue = impl.item(index);
      if (indexedValue !== undefined) {
        ownDesc = {
          writable: false,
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
      return false;
    }
    if (!Object.hasOwn(target, P)) {
      const creating = !(impl.namedItem(P) !== null);
      if (!creating) {
        return false;
      }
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
      return !(impl.item(index) !== undefined);
    }

    if (impl.namedItem(P) !== null && !(P in target)) {
      return false;
    }

    return Reflect.deleteProperty(target, P);
  }

  preventExtensions() {
    return false;
  }
}

const Impl = require("../implementations/URLSearchParamsCollection.js");
