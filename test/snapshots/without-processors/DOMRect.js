"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const Dictionary = require("./Dictionary.js");
const $enumerablePrototypeMembers = ["x", "y", "width", "height"];
const $enumerableStaticMembers = ["fromRect"];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "DOMRect";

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
  throw new globalObject.TypeError(`${context} is not of type 'DOMRect'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["DOMRect"].prototype;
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
  class DOMRect {
    constructor() {
      const args = [];
      {
        let curArg = arguments[0];
        if (curArg !== undefined) {
          curArg = $conversions["unrestricted double"](curArg, {
            context: `Failed to construct 'DOMRect': parameter 1`,
            globals: globalObject,
          });
        } else {
          curArg = 0;
        }
        args.push(curArg);
      }
      {
        let curArg = arguments[1];
        if (curArg !== undefined) {
          curArg = $conversions["unrestricted double"](curArg, {
            context: `Failed to construct 'DOMRect': parameter 2`,
            globals: globalObject,
          });
        } else {
          curArg = 0;
        }
        args.push(curArg);
      }
      {
        let curArg = arguments[2];
        if (curArg !== undefined) {
          curArg = $conversions["unrestricted double"](curArg, {
            context: `Failed to construct 'DOMRect': parameter 3`,
            globals: globalObject,
          });
        } else {
          curArg = 0;
        }
        args.push(curArg);
      }
      {
        let curArg = arguments[3];
        if (curArg !== undefined) {
          curArg = $conversions["unrestricted double"](curArg, {
            context: `Failed to construct 'DOMRect': parameter 4`,
            globals: globalObject,
          });
        } else {
          curArg = 0;
        }
        args.push(curArg);
      }
      return exports.setup(Object.create(new.target.prototype), globalObject, args);
    }

    get x() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get x");
      return $impl["x"];
    }

    set x(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set x");

      V = $conversions["unrestricted double"](V, {
        context: `Failed to set the 'x' property on 'DOMRect': The provided value`,
        globals: globalObject,
      });

      $impl["x"] = V;
    }

    get y() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get y");
      return $impl["y"];
    }

    set y(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set y");

      V = $conversions["unrestricted double"](V, {
        context: `Failed to set the 'y' property on 'DOMRect': The provided value`,
        globals: globalObject,
      });

      $impl["y"] = V;
    }

    get width() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get width");
      return $impl["width"];
    }

    set width(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set width");

      V = $conversions["unrestricted double"](V, {
        context: `Failed to set the 'width' property on 'DOMRect': The provided value`,
        globals: globalObject,
      });

      $impl["width"] = V;
    }

    get height() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get height");
      return $impl["height"];
    }

    set height(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set height");

      V = $conversions["unrestricted double"](V, {
        context: `Failed to set the 'height' property on 'DOMRect': The provided value`,
        globals: globalObject,
      });

      $impl["height"] = V;
    }

    static fromRect() {
      const args = [];
      {
        let curArg = arguments[0];
        curArg = Dictionary.convert(globalObject, curArg, {
          context: `Failed to execute 'fromRect' on 'DOMRect': parameter 1`,
        });
        args.push(curArg);
      }
      return $webidl2js.tryWrapperForImpl(Impl.implementation.fromRect(globalObject, ...args));
    }
  }
  $webidl2js.makeEnumerable(DOMRect.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(DOMRect.prototype, {
    [Symbol.toStringTag]: { value: "DOMRect", configurable: true },
  });
  $webidl2js.makeEnumerable(DOMRect, $enumerableStaticMembers);
  ctorRegistry[interfaceName] = DOMRect;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: DOMRect,
  });

  if (globalNames.includes("Window")) {
    Object.defineProperty(globalObject, "SVGRect", {
      configurable: true,
      writable: true,
      value: DOMRect,
    });

    Object.defineProperty(globalObject, "LegacyRect", {
      configurable: true,
      writable: true,
      value: DOMRect,
    });
  }
};

const Impl = require("../implementations/DOMRect.js");
