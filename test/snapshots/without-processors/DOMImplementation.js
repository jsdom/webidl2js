"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = [
  "createDocumentType",
  "createDocument",
  "createHTMLDocument",
  "hasFeature",
];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "DOMImplementation";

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
  throw new globalObject.TypeError(`${context} is not of type 'DOMImplementation'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["DOMImplementation"].prototype;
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
  class DOMImplementation {
    constructor() {
      throw new globalObject.TypeError("Illegal constructor");
    }

    createDocumentType(qualifiedName, publicId, systemId) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "createDocumentType");
      if (arguments.length < 3) {
        throw new globalObject.TypeError(
          `Failed to execute 'createDocumentType' on 'DOMImplementation': 3 arguments required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $conversions["DOMString"](curArg, {
          context: `Failed to execute 'createDocumentType' on 'DOMImplementation': parameter 1`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      {
        let curArg = arguments[1];
        curArg = $conversions["DOMString"](curArg, {
          context: `Failed to execute 'createDocumentType' on 'DOMImplementation': parameter 2`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      {
        let curArg = arguments[2];
        curArg = $conversions["DOMString"](curArg, {
          context: `Failed to execute 'createDocumentType' on 'DOMImplementation': parameter 3`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      return $webidl2js.tryWrapperForImpl($impl.createDocumentType(...args));
    }

    createDocument(namespace, qualifiedName) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "createDocument");
      if (arguments.length < 2) {
        throw new globalObject.TypeError(
          `Failed to execute 'createDocument' on 'DOMImplementation': 2 arguments required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        if (curArg === null || curArg === undefined) {
          curArg = null;
        } else {
          curArg = $conversions["DOMString"](curArg, {
            context: `Failed to execute 'createDocument' on 'DOMImplementation': parameter 1`,
            globals: globalObject,
          });
        }
        args.push(curArg);
      }
      {
        let curArg = arguments[1];
        curArg = $conversions["DOMString"](curArg, {
          context: `Failed to execute 'createDocument' on 'DOMImplementation': parameter 2`,
          globals: globalObject,
          treatNullAsEmptyString: true,
        });
        args.push(curArg);
      }
      {
        let curArg = arguments[2];
        if (curArg !== undefined) {
          if (curArg === null || curArg === undefined) {
            curArg = null;
          } else {
            curArg = $webidl2js.tryImplForWrapper(curArg);
          }
        } else {
          curArg = null;
        }
        args.push(curArg);
      }
      return $webidl2js.tryWrapperForImpl($impl.createDocument(...args));
    }

    createHTMLDocument() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "createHTMLDocument");
      const args = [];
      {
        let curArg = arguments[0];
        if (curArg !== undefined) {
          curArg = $conversions["DOMString"](curArg, {
            context: `Failed to execute 'createHTMLDocument' on 'DOMImplementation': parameter 1`,
            globals: globalObject,
          });
        }
        args.push(curArg);
      }
      return $webidl2js.tryWrapperForImpl($impl.createHTMLDocument(...args));
    }

    hasFeature() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "hasFeature");
      return $impl.hasFeature();
    }
  }
  $webidl2js.makeEnumerable(DOMImplementation.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(DOMImplementation.prototype, {
    [Symbol.toStringTag]: { value: "DOMImplementation", configurable: true },
  });
  ctorRegistry[interfaceName] = DOMImplementation;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: DOMImplementation,
  });
};

const Impl = require("../implementations/DOMImplementation.js");
