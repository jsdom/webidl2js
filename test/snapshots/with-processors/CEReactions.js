"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const CEReactions_js = require("../CEReactions.js");
const $enumerablePrototypeMembers = ["method", "promiseOperation", "attr", "promiseAttribute"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "CEReactions";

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
  throw new globalObject.TypeError(`${context} is not of type 'CEReactions'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["CEReactions"].prototype;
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
  class CEReactions {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    method() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "method");
      CEReactions_js.preSteps(globalObject);
      try {
        return $impl.method();
      } finally {
        CEReactions_js.postSteps(globalObject);
      }
    }

    promiseOperation() {
      try {
        const $impl = $requireImpl(this ?? globalObject, globalObject, "promiseOperation");
        CEReactions_js.preSteps(globalObject);
        try {
          return $webidl2js.tryWrapperForImpl($impl.promiseOperation());
        } finally {
          CEReactions_js.postSteps(globalObject);
        }
      } catch (e) {
        return globalObject.Promise.reject(e);
      }
    }

    get attr() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get attr");

      CEReactions_js.preSteps(globalObject);
      try {
        return $impl["attr"];
      } finally {
        CEReactions_js.postSteps(globalObject);
      }
    }

    set attr(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set attr");

      V = $conversions["DOMString"](V, {
        context: `Failed to set the 'attr' property on 'CEReactions': The provided value`,
        globals: globalObject,
      });

      CEReactions_js.preSteps(globalObject);
      try {
        $impl["attr"] = V;
      } finally {
        CEReactions_js.postSteps(globalObject);
      }
    }

    get promiseAttribute() {
      try {
        const $impl = $requireImpl(this ?? globalObject, globalObject, "get promiseAttribute");

        CEReactions_js.preSteps(globalObject);
        try {
          return $webidl2js.tryWrapperForImpl($impl["promiseAttribute"]);
        } finally {
          CEReactions_js.postSteps(globalObject);
        }
      } catch (e) {
        return globalObject.Promise.reject(e);
      }
    }
  }
  $webidl2js.makeEnumerable(CEReactions.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(CEReactions.prototype, {
    [Symbol.toStringTag]: { value: "CEReactions", configurable: true },
  });
  ctorRegistry[interfaceName] = CEReactions;

  // Only internally created wrappers have targets known to be ordinary objects. Caller-supplied
  // wrappers passed to `setup()` can be proxies, so their handlers must not probe the target's prototype.
  proxyHandlerCache.set(globalObject, {
    ordinary: new ProxyHandler(globalObject, CEReactions.prototype),
    other: new ProxyHandler(globalObject, null),
  });

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: CEReactions,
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

    if (!(
      this._interfacePrototype !== null &&
      Object.getPrototypeOf(target) === this._interfacePrototype &&
      Object.hasOwn(this._interfacePrototype, P)
    )) {
      if (impl[$webidl2js.supportsPropertyName](P) && !(P in target)) {
        const namedValue = impl[$webidl2js.namedGet](P);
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

    if (!(
      this._interfacePrototype !== null &&
      Object.getPrototypeOf(target) === this._interfacePrototype &&
      Object.hasOwn(this._interfacePrototype, P)
    )) {
      if (impl[$webidl2js.supportsPropertyName](P) && !(P in target)) {
        const namedValue = impl[$webidl2js.namedGet](P);
        return {
          writable: true,
          enumerable: true,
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

      if (typeof P === "string") {
        let namedValue = V;

        namedValue = $conversions["DOMString"](namedValue, {
          context: `Failed to set the '${P}' property on 'CEReactions': The provided value`,
          globals: globalObject,
        });

        CEReactions_js.preSteps(globalObject);
        try {
          const creating = !impl[$webidl2js.supportsPropertyName](P);
          if (creating) {
            impl[$webidl2js.namedSetNew](P, namedValue);
          } else {
            impl[$webidl2js.namedSetExisting](P, namedValue);
          }
        } finally {
          CEReactions_js.postSteps(globalObject);
        }

        return true;
      }
    }
    let ownDesc;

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
    if (!Object.hasOwn(target, P)) {
      if (desc.get || desc.set) {
        return false;
      }

      let namedValue = desc.value;

      namedValue = $conversions["DOMString"](namedValue, {
        context: `Failed to set the '${P}' property on 'CEReactions': The provided value`,
        globals: globalObject,
      });

      CEReactions_js.preSteps(globalObject);
      try {
        const creating = !impl[$webidl2js.supportsPropertyName](P);
        if (creating) {
          impl[$webidl2js.namedSetNew](P, namedValue);
        } else {
          impl[$webidl2js.namedSetExisting](P, namedValue);
        }
      } finally {
        CEReactions_js.postSteps(globalObject);
      }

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

    if (impl[$webidl2js.supportsPropertyName](P) && !(P in target)) {
      CEReactions_js.preSteps(globalObject);
      try {
        impl[$webidl2js.namedDelete](P);
        return true;
      } finally {
        CEReactions_js.postSteps(globalObject);
      }
    }

    return Reflect.deleteProperty(target, P);
  }

  preventExtensions() {
    return false;
  }
}

const Impl = require("../implementations/CEReactions.js");
