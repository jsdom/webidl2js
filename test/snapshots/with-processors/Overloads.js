"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const URL = require("./URL.js");
const $enumerablePrototypeMembers = [
  "compatible",
  "incompatible1",
  "incompatible2",
  "incompatible3",
];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "Overloads";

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
  throw new globalObject.TypeError(`${context} is not of type 'Overloads'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["Overloads"].prototype;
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
  class Overloads {
    constructor() {
      const args = [];
      switch (arguments.length) {
        case 0:
          break;
        default: {
          let curArg = arguments[0];
          if (URL.is(curArg)) {
            {
              let curArg = arguments[0];
              curArg = URL.convert(globalObject, curArg, {
                context: `Failed to construct 'Overloads': parameter 1`,
              });
              args.push(curArg);
            }
          } else {
            {
              let curArg = arguments[0];
              curArg = $conversions["DOMString"](curArg, {
                context: `Failed to construct 'Overloads': parameter 1`,
                globals: globalObject,
              });
              args.push(curArg);
            }
          }
        }
      }
      return exports.setup(Object.create(new.target.prototype), globalObject, args);
    }

    compatible(arg1) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "compatible");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'compatible' on 'Overloads': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      switch (arguments.length) {
        case 1:
          {
            let curArg = arguments[0];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'compatible' on 'Overloads': parameter 1`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          break;
        case 2:
          {
            let curArg = arguments[0];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'compatible' on 'Overloads': parameter 1`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'compatible' on 'Overloads': parameter 2`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          break;
        default:
          {
            let curArg = arguments[0];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'compatible' on 'Overloads': parameter 1`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'compatible' on 'Overloads': parameter 2`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[2];
            if (curArg !== undefined) {
              curArg = $conversions["long"](curArg, {
                context: `Failed to execute 'compatible' on 'Overloads': parameter 3`,
                globals: globalObject,
              });
            } else {
              curArg = 0;
            }
            args.push(curArg);
          }
      }
      return $webidl2js.tryWrapperForImpl($impl.compatible(...args));
    }

    incompatible1(arg1) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "incompatible1");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'incompatible1' on 'Overloads': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if (typeof curArg === "number") {
          {
            let curArg = arguments[0];
            curArg = $conversions["long"](curArg, {
              context: `Failed to execute 'incompatible1' on 'Overloads': parameter 1`,
              globals: globalObject,
            });
            args.push(curArg);
          }
        } else {
          {
            let curArg = arguments[0];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'incompatible1' on 'Overloads': parameter 1`,
              globals: globalObject,
            });
            args.push(curArg);
          }
        }
      }
      return $impl.incompatible1(...args);
    }

    incompatible2(arg1) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "incompatible2");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'incompatible2' on 'Overloads': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      switch (arguments.length) {
        case 1:
          {
            let curArg = arguments[0];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'incompatible2' on 'Overloads': parameter 1`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          break;
        default:
          {
            let curArg = arguments[0];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'incompatible2' on 'Overloads': parameter 1`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'incompatible2' on 'Overloads': parameter 2`,
              globals: globalObject,
            });
            args.push(curArg);
          }
      }
      return $impl.incompatible2(...args);
    }

    incompatible3(arg1) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "incompatible3");
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to execute 'incompatible3' on 'Overloads': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      switch (arguments.length) {
        case 1:
          {
            let curArg = arguments[0];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'incompatible3' on 'Overloads': parameter 1`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          break;
        case 2:
          {
            let curArg = arguments[0];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'incompatible3' on 'Overloads': parameter 1`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            if (curArg === undefined) {
              {
                let curArg = arguments[1];
                if (curArg !== undefined) {
                  curArg = URL.convert(globalObject, curArg, {
                    context: `Failed to execute 'incompatible3' on 'Overloads': parameter 2`,
                  });
                }
                args.push(curArg);
              }
            } else if (URL.is(curArg)) {
              {
                let curArg = arguments[1];
                if (curArg !== undefined) {
                  curArg = URL.convert(globalObject, curArg, {
                    context: `Failed to execute 'incompatible3' on 'Overloads': parameter 2`,
                  });
                }
                args.push(curArg);
              }
            } else if ($webidl2js.isArrayBuffer(curArg)) {
              {
                let curArg = arguments[1];
                if ($webidl2js.isArrayBuffer(curArg)) {
                  curArg = $conversions["ArrayBuffer"](curArg, {
                    context: `Failed to execute 'incompatible3' on 'Overloads': parameter 2`,
                    globals: globalObject,
                  });
                } else if (ArrayBuffer.isView(curArg)) {
                  curArg = $conversions["ArrayBufferView"](curArg, {
                    context: `Failed to execute 'incompatible3' on 'Overloads': parameter 2`,
                    globals: globalObject,
                  });
                } else {
                  throw new globalObject.TypeError(
                    `Failed to execute 'incompatible3' on 'Overloads': parameter 2 is not of any supported type.`,
                  );
                }
                args.push(curArg);
              }
            } else if (ArrayBuffer.isView(curArg)) {
              {
                let curArg = arguments[1];
                if ($webidl2js.isArrayBuffer(curArg)) {
                  curArg = $conversions["ArrayBuffer"](curArg, {
                    context: `Failed to execute 'incompatible3' on 'Overloads': parameter 2`,
                    globals: globalObject,
                  });
                } else if (ArrayBuffer.isView(curArg)) {
                  curArg = $conversions["ArrayBufferView"](curArg, {
                    context: `Failed to execute 'incompatible3' on 'Overloads': parameter 2`,
                    globals: globalObject,
                  });
                } else {
                  throw new globalObject.TypeError(
                    `Failed to execute 'incompatible3' on 'Overloads': parameter 2 is not of any supported type.`,
                  );
                }
                args.push(curArg);
              }
            } else {
              {
                let curArg = arguments[1];
                curArg = $conversions["DOMString"](curArg, {
                  context: `Failed to execute 'incompatible3' on 'Overloads': parameter 2`,
                  globals: globalObject,
                });
                args.push(curArg);
              }
            }
          }
          break;
        case 3:
          throw new globalObject.TypeError(
            `Failed to execute 'incompatible3' on 'Overloads': only ${arguments.length} arguments present.`,
          );
          break;
        default:
          {
            let curArg = arguments[0];
            curArg = $conversions["DOMString"](curArg, {
              context: `Failed to execute 'incompatible3' on 'Overloads': parameter 1`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            curArg = $conversions["long"](curArg, {
              context: `Failed to execute 'incompatible3' on 'Overloads': parameter 2`,
              globals: globalObject,
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[2];
            if ($webidl2js.isArrayBuffer(curArg)) {
              curArg = $conversions["ArrayBuffer"](curArg, {
                context: `Failed to execute 'incompatible3' on 'Overloads': parameter 3`,
                globals: globalObject,
              });
            } else if (ArrayBuffer.isView(curArg)) {
              curArg = $conversions["ArrayBufferView"](curArg, {
                context: `Failed to execute 'incompatible3' on 'Overloads': parameter 3`,
                globals: globalObject,
              });
            } else {
              throw new globalObject.TypeError(
                `Failed to execute 'incompatible3' on 'Overloads': parameter 3 is not of any supported type.`,
              );
            }
            args.push(curArg);
          }
          {
            let curArg = arguments[3];
            if ($webidl2js.isArrayBuffer(curArg)) {
              curArg = $conversions["ArrayBuffer"](curArg, {
                context: `Failed to execute 'incompatible3' on 'Overloads': parameter 4`,
                globals: globalObject,
              });
            } else if (ArrayBuffer.isView(curArg)) {
              curArg = $conversions["ArrayBufferView"](curArg, {
                context: `Failed to execute 'incompatible3' on 'Overloads': parameter 4`,
                globals: globalObject,
              });
            } else {
              throw new globalObject.TypeError(
                `Failed to execute 'incompatible3' on 'Overloads': parameter 4 is not of any supported type.`,
              );
            }
            args.push(curArg);
          }
      }
      return $impl.incompatible3(...args);
    }
  }
  $webidl2js.makeEnumerable(Overloads.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(Overloads.prototype, {
    [Symbol.toStringTag]: { value: "Overloads", configurable: true },
  });
  ctorRegistry[interfaceName] = Overloads;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: Overloads,
  });
};

const Impl = require("../implementations/Overloads.js");
