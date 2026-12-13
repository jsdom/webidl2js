"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = [
  "toJSON",
  "x",
  "enabled",
  "label",
  "payload",
  "nested",
  "choice",
  "names",
  "ignored",
  "promise",
  "handler",
  "nonJSONUnion",
  "workerOnly",
];
const $enumerableStaticMembers = ["staticValue"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "DefaultToJSON";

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
  throw new globalObject.TypeError(`${context} is not of type 'DefaultToJSON'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["DefaultToJSON"].prototype;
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

const exposed = new Set(["Window", "Worker"]);

exports.install = (globalObject, globalNames) => {
  if (!globalNames.some((globalName) => exposed.has(globalName))) {
    return;
  }

  const ctorRegistry = $webidl2js.initCtorRegistry(globalObject);
  class DefaultToJSON {
    constructor() {
      return exports.setup(Object.create(new.target.prototype), globalObject, undefined);
    }

    toJSON() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "toJSON");
      return $webidl2js.newObjectInRealm(globalObject, {
        x: $webidl2js.tryWrapperForImpl($impl["x"]),
        enabled: $impl["enabled"],
        label: (() => {
          const value = $impl.getAttributeNS(null, "label");
          return value === null ? "" : value;
        })(),
        payload: $impl["payload"],
        nested: $webidl2js.tryWrapperForImpl($impl["nested"]),
        choice: $webidl2js.tryWrapperForImpl($impl["choice"]),
        names: $webidl2js.tryWrapperForImpl($impl["names"]),
        ...(globalNames.includes("Worker") ? { workerOnly: $impl["workerOnly"] } : {}),
      });
    }

    get x() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get x");
      return $webidl2js.tryWrapperForImpl($impl["x"]);
    }

    set x(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set x");

      V = $conversions["unrestricted double"](V, {
        context: `Failed to set the 'x' property on 'DefaultToJSON': The provided value`,
        globals: globalObject,
      });

      $impl["x"] = V;
    }

    get enabled() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get enabled");
      return $impl["enabled"];
    }

    get label() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get label");

      const value = $impl.getAttributeNS(null, "label");
      return value === null ? "" : value;
    }

    get payload() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get payload");
      return $impl["payload"];
    }

    get nested() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get nested");
      return $webidl2js.tryWrapperForImpl($impl["nested"]);
    }

    get choice() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get choice");
      return $webidl2js.tryWrapperForImpl($impl["choice"]);
    }

    get names() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get names");
      return $webidl2js.tryWrapperForImpl($impl["names"]);
    }

    get ignored() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get ignored");
      return $impl["ignored"];
    }

    get promise() {
      try {
        const $impl = $requireImpl(this ?? globalObject, globalObject, "get promise");
        return $webidl2js.tryWrapperForImpl($impl["promise"]);
      } catch (e) {
        return globalObject.Promise.reject(e);
      }
    }

    get handler() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get handler");
      return $webidl2js.tryWrapperForImpl($impl["handler"]);
    }

    get nonJSONUnion() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get nonJSONUnion");
      return $webidl2js.tryWrapperForImpl($impl["nonJSONUnion"]);
    }

    get workerOnly() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get workerOnly");
      return $impl["workerOnly"];
    }

    static get staticValue() {
      return Impl.implementation["staticValue"];
    }
  }
  $webidl2js.makeEnumerable(DefaultToJSON.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(DefaultToJSON.prototype, {
    [Symbol.toStringTag]: { value: "DefaultToJSON", configurable: true },
    CONSTANT: { value: 1, enumerable: true },
  });
  $webidl2js.makeEnumerable(DefaultToJSON, $enumerableStaticMembers);
  Object.defineProperties(DefaultToJSON, { CONSTANT: { value: 1, enumerable: true } });
  ctorRegistry[interfaceName] = DefaultToJSON;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: DefaultToJSON,
  });
};

const Impl = require("../implementations/DefaultToJSON.js");
