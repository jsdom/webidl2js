"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const Dictionary = require("./Dictionary.js");
const $enumerablePrototypeMembers = [
  "dictionaryValue",
  "iterableOrDictionaryValue",
  "asyncIterableValue",
  "frozenArrayValue",
  "booleanOrNumberValue",
  "selfValue",
  "unknownValue",
];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "UnionTypes";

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
  throw new globalObject.TypeError(`${context} is not of type 'UnionTypes'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["UnionTypes"].prototype;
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
  class UnionTypes {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    dictionaryValue(value) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "dictionaryValue");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'dictionaryValue' on 'UnionTypes': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if (curArg === null || curArg === undefined) {
          curArg = Dictionary.convert(globalObject, curArg, {
            context: `Failed to execute 'dictionaryValue' on 'UnionTypes': parameter 1`,
          });
        } else if ($webidl2js.isObject(curArg)) {
          curArg = Dictionary.convert(globalObject, curArg, {
            context: `Failed to execute 'dictionaryValue' on 'UnionTypes': parameter 1 dictionary`,
          });
        } else {
          curArg = $conversions["DOMString"](curArg, {
            context: `Failed to execute 'dictionaryValue' on 'UnionTypes': parameter 1`,
            globals: globalObject,
          });
        }
        args.push(curArg);
      }
      return $impl.dictionaryValue(...args);
    }

    iterableOrDictionaryValue(value) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "iterableOrDictionaryValue");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'iterableOrDictionaryValue' on 'UnionTypes': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        {
          let sequence;
          if (curArg === null || curArg === undefined) {
            curArg = Dictionary.convert(globalObject, curArg, {
              context: `Failed to execute 'iterableOrDictionaryValue' on 'UnionTypes': parameter 1`,
            });
          } else if (
            $webidl2js.isObject(curArg) &&
            (sequence = $webidl2js.tryConvertSequence(
              globalObject,
              curArg,
              (item) => {
                item = $conversions["DOMString"](item, {
                  context: `Failed to execute 'iterableOrDictionaryValue' on 'UnionTypes': parameter 1's element`,
                  globals: globalObject,
                });
                return item;
              },
              `Failed to execute 'iterableOrDictionaryValue' on 'UnionTypes': parameter 1`,
            )) !== undefined
          ) {
            curArg = sequence;
          } else if ($webidl2js.isObject(curArg)) {
            curArg = Dictionary.convert(globalObject, curArg, {
              context: `Failed to execute 'iterableOrDictionaryValue' on 'UnionTypes': parameter 1 dictionary`,
            });
          } else {
            throw new globalObject.TypeError(
              `Failed to execute 'iterableOrDictionaryValue' on 'UnionTypes': parameter 1 is not of any supported type.`,
            );
          }
        }
        args.push(curArg);
      }
      return $impl.iterableOrDictionaryValue(...args);
    }

    asyncIterableValue(value) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "asyncIterableValue");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'asyncIterableValue' on 'UnionTypes': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        {
          let sequence;
          if (
            $webidl2js.isObject(curArg) &&
            (sequence = $webidl2js.tryConvertAsyncSequence(
              globalObject,
              curArg,
              (item) => {
                item = $conversions["DOMString"](item, {
                  context: `Failed to execute 'asyncIterableValue' on 'UnionTypes': parameter 1's element`,
                  globals: globalObject,
                });
                return item;
              },
              `Failed to execute 'asyncIterableValue' on 'UnionTypes': parameter 1`,
            )) !== undefined
          ) {
            curArg = sequence;
          } else if (typeof curArg === "boolean") {
            curArg = $conversions["boolean"](curArg, {
              context: `Failed to execute 'asyncIterableValue' on 'UnionTypes': parameter 1`,
              globals: globalObject,
            });
          } else {
            curArg = $conversions["boolean"](curArg, {
              context: `Failed to execute 'asyncIterableValue' on 'UnionTypes': parameter 1`,
              globals: globalObject,
            });
          }
        }
        args.push(curArg);
      }
      return $impl.asyncIterableValue(...args);
    }

    frozenArrayValue(value) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "frozenArrayValue");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'frozenArrayValue' on 'UnionTypes': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        {
          let sequence;
          if (
            $webidl2js.isObject(curArg) &&
            (sequence = $webidl2js.tryConvertSequence(
              globalObject,
              curArg,
              (item) => {
                item = $conversions["DOMString"](item, {
                  context: `Failed to execute 'frozenArrayValue' on 'UnionTypes': parameter 1's element`,
                  globals: globalObject,
                });
                return item;
              },
              `Failed to execute 'frozenArrayValue' on 'UnionTypes': parameter 1`,
            )) !== undefined
          ) {
            curArg = Object.freeze(sequence);
          } else if (typeof curArg === "boolean") {
            curArg = $conversions["boolean"](curArg, {
              context: `Failed to execute 'frozenArrayValue' on 'UnionTypes': parameter 1`,
              globals: globalObject,
            });
          } else {
            curArg = $conversions["boolean"](curArg, {
              context: `Failed to execute 'frozenArrayValue' on 'UnionTypes': parameter 1`,
              globals: globalObject,
            });
          }
        }
        args.push(curArg);
      }
      return $impl.frozenArrayValue(...args);
    }

    booleanOrNumberValue(value) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "booleanOrNumberValue");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'booleanOrNumberValue' on 'UnionTypes': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if (typeof curArg === "boolean") {
          curArg = $conversions["boolean"](curArg, {
            context: `Failed to execute 'booleanOrNumberValue' on 'UnionTypes': parameter 1`,
            globals: globalObject,
          });
        } else if (typeof curArg === "number") {
          curArg = $conversions["long"](curArg, {
            context: `Failed to execute 'booleanOrNumberValue' on 'UnionTypes': parameter 1`,
            globals: globalObject,
          });
        } else {
          curArg = $conversions["long"](curArg, {
            context: `Failed to execute 'booleanOrNumberValue' on 'UnionTypes': parameter 1`,
            globals: globalObject,
          });
        }
        args.push(curArg);
      }
      return $impl.booleanOrNumberValue(...args);
    }

    selfValue(value) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "selfValue");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'selfValue' on 'UnionTypes': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if (exports.is(curArg)) {
          curArg = $webidl2js.implForWrapper(curArg);
        } else {
          curArg = $conversions["DOMString"](curArg, {
            context: `Failed to execute 'selfValue' on 'UnionTypes': parameter 1`,
            globals: globalObject,
          });
        }
        args.push(curArg);
      }
      return $impl.selfValue(...args);
    }

    unknownValue(value) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "unknownValue");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'unknownValue' on 'UnionTypes': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $webidl2js.tryImplForWrapper(curArg);
        args.push(curArg);
      }
      return $impl.unknownValue(...args);
    }
  }
  $webidl2js.makeEnumerable(UnionTypes.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(UnionTypes.prototype, {
    [Symbol.toStringTag]: { value: "UnionTypes", configurable: true },
  });
  ctorRegistry[interfaceName] = UnionTypes;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: UnionTypes,
  });
};

const Impl = require("../implementations/UnionTypes.js");
