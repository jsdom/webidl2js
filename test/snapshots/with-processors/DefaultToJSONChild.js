"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = ["toJSON", "x", "child", "partialValue", "mixedIn"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;
const DefaultToJSONMiddle = require("./DefaultToJSONMiddle.js");

const interfaceName = "DefaultToJSONChild";

const $interfaceDescriptor = $webidl2js.createInterfaceDescriptor(
  () => DefaultToJSONMiddle.interfaceDescriptor,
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
  throw new globalObject.TypeError(`${context} is not of type 'DefaultToJSONChild'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["DefaultToJSONChild"].prototype;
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
  DefaultToJSONMiddle._internalSetup(wrapper, globalObject);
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

const exposed = new Set(["Window", "Worker"]);

exports.install = (globalObject, globalNames) => {
  if (!globalNames.some((globalName) => exposed.has(globalName))) {
    return;
  }

  const ctorRegistry = $webidl2js.initCtorRegistry(globalObject);
  class DefaultToJSONChild extends globalObject.DefaultToJSONMiddle {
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
        x: $webidl2js.tryWrapperForImpl($impl["x"]),
        child: $impl["child"],
        partialValue: $impl["partialValue"],
        mixedIn: $impl["mixedIn"],
      });
    }

    get x() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get x");
      return $webidl2js.tryWrapperForImpl($impl["x"]);
    }

    set x(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set x");

      V = $conversions["unrestricted double"](V, {
        context: `Failed to set the 'x' property on 'DefaultToJSONChild': The provided value`,
        globals: globalObject,
      });

      $impl["x"] = V;
    }

    get child() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get child");
      return $impl["child"];
    }

    get partialValue() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get partialValue");
      return $impl["partialValue"];
    }

    get mixedIn() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get mixedIn");
      return $impl["mixedIn"];
    }
  }
  $webidl2js.makeEnumerable(DefaultToJSONChild.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(DefaultToJSONChild.prototype, {
    [Symbol.toStringTag]: { value: "DefaultToJSONChild", configurable: true },
  });
  ctorRegistry[interfaceName] = DefaultToJSONChild;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: DefaultToJSONChild,
  });
};

const Impl = require("../implementations/DefaultToJSONChild.js");
