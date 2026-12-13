"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const URL = require("./URL.js");
const $enumerablePrototypeMembers = ["simple1", "simple2", "overloaded1", "overloaded2"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "Variadic";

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
  throw new globalObject.TypeError(`${context} is not of type 'Variadic'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["Variadic"].prototype;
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
  class Variadic {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    simple1() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "simple1");
      const args = [];
      for (let i = 0; i < arguments.length; i++) {
        let curArg = arguments[i];
        curArg = $conversions["DOMString"](curArg, {
          context: `Failed to execute 'simple1' on 'Variadic': parameter ${i + 1}`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      return $impl.simple1(...args);
    }

    simple2(first) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "simple2");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'simple2' on 'Variadic': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $conversions["DOMString"](curArg, {
          context: `Failed to execute 'simple2' on 'Variadic': parameter 1`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      for (let i = 1; i < arguments.length; i++) {
        let curArg = arguments[i];
        curArg = URL.convert(globalObject, curArg, {
          context: `Failed to execute 'simple2' on 'Variadic': parameter ${i + 1}`,
        });
        args.push(curArg);
      }
      return $impl.simple2(...args);
    }

    overloaded1() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "overloaded1");
      const args = [];
      switch (arguments.length) {
        case 0:
          break;
        default: {
          let curArg = arguments[0];
          if (typeof curArg === "number") {
            for (let i = 0; i < arguments.length; i++) {
              let curArg = arguments[i];
              curArg = $conversions["unsigned long"](curArg, {
                context: `Failed to execute 'overloaded1' on 'Variadic': parameter ${i + 1}`,
                globals: globalObject,
              });
              args.push(curArg);
            }
          } else {
            for (let i = 0; i < arguments.length; i++) {
              let curArg = arguments[i];
              curArg = $conversions["DOMString"](curArg, {
                context: `Failed to execute 'overloaded1' on 'Variadic': parameter ${i + 1}`,
                globals: globalObject,
              });
              args.push(curArg);
            }
          }
        }
      }
      return $impl.overloaded1(...args);
    }

    overloaded2(first) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "overloaded2");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'overloaded2' on 'Variadic': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      switch (arguments.length) {
        case 1:
          {
            let curArg = arguments[0];
            if (typeof curArg === "number") {
              {
                let curArg = arguments[0];
                curArg = $conversions["unsigned long"](curArg, {
                  context: `Failed to execute 'overloaded2' on 'Variadic': parameter 1`,
                  globals: globalObject,
                });
                args.push(curArg);
              }
            } else {
              {
                let curArg = arguments[0];
                curArg = $conversions["DOMString"](curArg, {
                  context: `Failed to execute 'overloaded2' on 'Variadic': parameter 1`,
                  globals: globalObject,
                });
                args.push(curArg);
              }
            }
          }
          break;
        default: {
          let curArg = arguments[0];
          if (typeof curArg === "number") {
            {
              let curArg = arguments[0];
              curArg = $conversions["unsigned long"](curArg, {
                context: `Failed to execute 'overloaded2' on 'Variadic': parameter 1`,
                globals: globalObject,
              });
              args.push(curArg);
            }
            for (let i = 1; i < arguments.length; i++) {
              let curArg = arguments[i];
              curArg = $conversions["DOMString"](curArg, {
                context: `Failed to execute 'overloaded2' on 'Variadic': parameter ${i + 1}`,
                globals: globalObject,
              });
              args.push(curArg);
            }
          } else {
            {
              let curArg = arguments[0];
              curArg = $conversions["DOMString"](curArg, {
                context: `Failed to execute 'overloaded2' on 'Variadic': parameter 1`,
                globals: globalObject,
              });
              args.push(curArg);
            }
            for (let i = 1; i < arguments.length; i++) {
              let curArg = arguments[i];
              curArg = $conversions["DOMString"](curArg, {
                context: `Failed to execute 'overloaded2' on 'Variadic': parameter ${i + 1}`,
                globals: globalObject,
              });
              args.push(curArg);
            }
          }
        }
      }
      return $impl.overloaded2(...args);
    }
  }
  $webidl2js.makeEnumerable(Variadic.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(Variadic.prototype, {
    [Symbol.toStringTag]: { value: "Variadic", configurable: true },
  });
  ctorRegistry[interfaceName] = Variadic;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: Variadic,
  });
};

const Impl = require("../implementations/Variadic.js");
