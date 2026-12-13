"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const URL = require("./URL.js");
const $enumerablePrototypeMembers = [
  "recordConsumer",
  "recordConsumer2",
  "sequenceConsumer",
  "sequenceConsumer2",
  "asyncSequenceConsumer",
  "asyncSequenceConsumer2",
  "frozenArrayConsumer",
  "defaultSequenceConsumer",
  "asyncSequencePassthrough",
];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "SeqAndRec";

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
  throw new globalObject.TypeError(`${context} is not of type 'SeqAndRec'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["SeqAndRec"].prototype;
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
  class SeqAndRec {
    constructor() {
      return exports.setup(Object.create(new.target.prototype), globalObject, undefined);
    }

    recordConsumer(rec) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "recordConsumer");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'recordConsumer' on 'SeqAndRec': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if (!$webidl2js.isObject(curArg)) {
          throw new globalObject.TypeError(
            `Failed to execute 'recordConsumer' on 'SeqAndRec': parameter 1 is not an object.`,
          );
        } else {
          const result = Object.create(null);
          for (const key of Reflect.ownKeys(curArg)) {
            const desc = Object.getOwnPropertyDescriptor(curArg, key);
            if (desc && desc.enumerable) {
              let typedKey = key;

              typedKey = $conversions["USVString"](typedKey, {
                context: `Failed to execute 'recordConsumer' on 'SeqAndRec': parameter 1's key`,
                globals: globalObject,
              });

              let typedValue = curArg[key];

              typedValue = $conversions["double"](typedValue, {
                context: `Failed to execute 'recordConsumer' on 'SeqAndRec': parameter 1's value`,
                globals: globalObject,
              });

              result[typedKey] = typedValue;
            }
          }
          curArg = result;
        }
        args.push(curArg);
      }
      return $impl.recordConsumer(...args);
    }

    recordConsumer2(rec) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "recordConsumer2");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'recordConsumer2' on 'SeqAndRec': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if (!$webidl2js.isObject(curArg)) {
          throw new globalObject.TypeError(
            `Failed to execute 'recordConsumer2' on 'SeqAndRec': parameter 1 is not an object.`,
          );
        } else {
          const result = Object.create(null);
          for (const key of Reflect.ownKeys(curArg)) {
            const desc = Object.getOwnPropertyDescriptor(curArg, key);
            if (desc && desc.enumerable) {
              let typedKey = key;

              typedKey = $conversions["USVString"](typedKey, {
                context: `Failed to execute 'recordConsumer2' on 'SeqAndRec': parameter 1's key`,
                globals: globalObject,
              });

              let typedValue = curArg[key];

              typedValue = URL.convert(globalObject, typedValue, {
                context: `Failed to execute 'recordConsumer2' on 'SeqAndRec': parameter 1's value`,
              });

              result[typedKey] = typedValue;
            }
          }
          curArg = result;
        }
        args.push(curArg);
      }
      return $impl.recordConsumer2(...args);
    }

    sequenceConsumer(seq) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "sequenceConsumer");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'sequenceConsumer' on 'SeqAndRec': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if (!$webidl2js.isObject(curArg)) {
          throw new globalObject.TypeError(
            `Failed to execute 'sequenceConsumer' on 'SeqAndRec': parameter 1 is not an iterable object.`,
          );
        } else {
          const V = [];
          const tmp = curArg;
          for (let nextItem of tmp) {
            nextItem = $conversions["USVString"](nextItem, {
              context: `Failed to execute 'sequenceConsumer' on 'SeqAndRec': parameter 1's element`,
              globals: globalObject,
            });

            V.push(nextItem);
          }
          curArg = V;
        }
        args.push(curArg);
      }
      return $impl.sequenceConsumer(...args);
    }

    sequenceConsumer2(seq) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "sequenceConsumer2");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'sequenceConsumer2' on 'SeqAndRec': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if (!$webidl2js.isObject(curArg)) {
          throw new globalObject.TypeError(
            `Failed to execute 'sequenceConsumer2' on 'SeqAndRec': parameter 1 is not an iterable object.`,
          );
        } else {
          const V = [];
          const tmp = curArg;
          for (let nextItem of tmp) {
            nextItem = $webidl2js.tryImplForWrapper(nextItem);

            V.push(nextItem);
          }
          curArg = V;
        }
        args.push(curArg);
      }
      return $impl.sequenceConsumer2(...args);
    }

    asyncSequenceConsumer(async_seq) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "asyncSequenceConsumer");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'asyncSequenceConsumer' on 'SeqAndRec': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $webidl2js.convertAsyncSequence(
          globalObject,
          curArg,
          function (item) {
            item = $conversions["USVString"](item, {
              context: `Failed to execute 'asyncSequenceConsumer' on 'SeqAndRec': parameter 1's element`,
              globals: globalObject,
            });
            return item;
          },
          `Failed to execute 'asyncSequenceConsumer' on 'SeqAndRec': parameter 1`,
        );
        args.push(curArg);
      }
      return $impl.asyncSequenceConsumer(...args);
    }

    asyncSequenceConsumer2(async_seq) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "asyncSequenceConsumer2");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'asyncSequenceConsumer2' on 'SeqAndRec': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $webidl2js.convertAsyncSequence(
          globalObject,
          curArg,
          function (item) {
            item = $webidl2js.tryImplForWrapper(item);
            return item;
          },
          `Failed to execute 'asyncSequenceConsumer2' on 'SeqAndRec': parameter 1`,
        );
        args.push(curArg);
      }
      return $impl.asyncSequenceConsumer2(...args);
    }

    frozenArrayConsumer(arr) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "frozenArrayConsumer");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'frozenArrayConsumer' on 'SeqAndRec': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if (!$webidl2js.isObject(curArg)) {
          throw new globalObject.TypeError(
            `Failed to execute 'frozenArrayConsumer' on 'SeqAndRec': parameter 1 is not an iterable object.`,
          );
        } else {
          const V = [];
          const tmp = curArg;
          for (let nextItem of tmp) {
            nextItem = $conversions["double"](nextItem, {
              context: `Failed to execute 'frozenArrayConsumer' on 'SeqAndRec': parameter 1's element`,
              globals: globalObject,
            });

            V.push(nextItem);
          }
          curArg = V;
        }
        curArg = Object.freeze(curArg);
        args.push(curArg);
      }
      return $impl.frozenArrayConsumer(...args);
    }

    defaultSequenceConsumer() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "defaultSequenceConsumer");
      const args = [];
      {
        let curArg = arguments[0];
        if (curArg !== undefined) {
          if (!$webidl2js.isObject(curArg)) {
            throw new globalObject.TypeError(
              `Failed to execute 'defaultSequenceConsumer' on 'SeqAndRec': parameter 1 is not an iterable object.`,
            );
          } else {
            const V = [];
            const tmp = curArg;
            for (let nextItem of tmp) {
              nextItem = $conversions["DOMString"](nextItem, {
                context: `Failed to execute 'defaultSequenceConsumer' on 'SeqAndRec': parameter 1's element`,
                globals: globalObject,
              });

              V.push(nextItem);
            }
            curArg = V;
          }
        } else {
          curArg = [];
        }
        args.push(curArg);
      }
      return $impl.defaultSequenceConsumer(...args);
    }

    asyncSequencePassthrough(async_seq) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "asyncSequencePassthrough");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'asyncSequencePassthrough' on 'SeqAndRec': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $webidl2js.convertAsyncSequence(
          globalObject,
          curArg,
          function (item) {
            item = $conversions["double"](item, {
              context: `Failed to execute 'asyncSequencePassthrough' on 'SeqAndRec': parameter 1's element`,
              globals: globalObject,
            });
            return item;
          },
          `Failed to execute 'asyncSequencePassthrough' on 'SeqAndRec': parameter 1`,
        );
        args.push(curArg);
      }
      return $webidl2js.tryWrapperForImpl($impl.asyncSequencePassthrough(...args));
    }
  }
  $webidl2js.makeEnumerable(SeqAndRec.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(SeqAndRec.prototype, {
    [Symbol.toStringTag]: { value: "SeqAndRec", configurable: true },
  });
  ctorRegistry[interfaceName] = SeqAndRec;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: SeqAndRec,
  });
};

const Impl = require("../implementations/SeqAndRec.js");
