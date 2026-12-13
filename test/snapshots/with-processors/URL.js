"use strict";

const $conversions = require("webidl-conversions");
const $webidl2js = require("./webidl2js-internals.js");

const $enumerablePrototypeMembers = [
  "toJSON",
  "href",
  "toString",
  "origin",
  "protocol",
  "username",
  "password",
  "host",
  "hostname",
  "port",
  "pathname",
  "search",
  "searchParams",
  "hash",
];
const ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;

const interfaceName = "URL";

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
  throw new globalObject.TypeError(`${context} is not of type 'URL'.`);
};

function makeWrapper(globalObject, newTarget) {
  let proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }

  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["URL"].prototype;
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
  class URL {
    constructor(url) {
      if (arguments.length < 1) {
        throw new globalObject.TypeError(
          `Failed to construct 'URL': 1 argument required, but only ${arguments.length} present.`,
        );
      }
      const args = [];
      {
        let curArg = arguments[0];
        curArg = $conversions["USVString"](curArg, {
          context: `Failed to construct 'URL': parameter 1`,
          globals: globalObject,
        });
        args.push(curArg);
      }
      {
        let curArg = arguments[1];
        if (curArg !== undefined) {
          curArg = $conversions["USVString"](curArg, {
            context: `Failed to construct 'URL': parameter 2`,
            globals: globalObject,
          });
        }
        args.push(curArg);
      }
      return exports.setup(Object.create(new.target.prototype), globalObject, args);
    }

    toJSON() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "toJSON");
      return $impl.toJSON();
    }

    get href() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get href");
      return $impl["href"];
    }

    set href(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set href");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'href' property on 'URL': The provided value`,
        globals: globalObject,
      });

      $impl["href"] = V;
    }

    toString() {
      const $impl = $requireImpl(this, globalObject, "toString");

      return $impl["href"];
    }

    get origin() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get origin");
      return $impl["origin"];
    }

    get protocol() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get protocol");
      return $impl["protocol"];
    }

    set protocol(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set protocol");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'protocol' property on 'URL': The provided value`,
        globals: globalObject,
      });

      $impl["protocol"] = V;
    }

    get username() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get username");
      return $impl["username"];
    }

    set username(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set username");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'username' property on 'URL': The provided value`,
        globals: globalObject,
      });

      $impl["username"] = V;
    }

    get password() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get password");
      return $impl["password"];
    }

    set password(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set password");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'password' property on 'URL': The provided value`,
        globals: globalObject,
      });

      $impl["password"] = V;
    }

    get host() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get host");
      return $impl["host"];
    }

    set host(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set host");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'host' property on 'URL': The provided value`,
        globals: globalObject,
      });

      $impl["host"] = V;
    }

    get hostname() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get hostname");
      return $impl["hostname"];
    }

    set hostname(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set hostname");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'hostname' property on 'URL': The provided value`,
        globals: globalObject,
      });

      $impl["hostname"] = V;
    }

    get port() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get port");
      return $impl["port"];
    }

    set port(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set port");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'port' property on 'URL': The provided value`,
        globals: globalObject,
      });

      $impl["port"] = V;
    }

    get pathname() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get pathname");
      return $impl["pathname"];
    }

    set pathname(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set pathname");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'pathname' property on 'URL': The provided value`,
        globals: globalObject,
      });

      $impl["pathname"] = V;
    }

    get search() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get search");
      return $impl["search"];
    }

    set search(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set search");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'search' property on 'URL': The provided value`,
        globals: globalObject,
      });

      $impl["search"] = V;
    }

    get searchParams() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get searchParams");
      return $webidl2js.getSameObject(this, "searchParams", () => {
        return $webidl2js.tryWrapperForImpl($impl["searchParams"]);
      });
    }

    get hash() {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "get hash");
      return $impl["hash"];
    }

    set hash(V) {
      const $impl = $requireImpl(this ?? globalObject, globalObject, "set hash");

      V = $conversions["USVString"](V, {
        context: `Failed to set the 'hash' property on 'URL': The provided value`,
        globals: globalObject,
      });

      $impl["hash"] = V;
    }
  }
  $webidl2js.makeEnumerable(URL.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(URL.prototype, {
    [Symbol.toStringTag]: { value: "URL", configurable: true },
  });
  ctorRegistry[interfaceName] = URL;

  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: URL,
  });

  if (globalNames.includes("Window")) {
    Object.defineProperty(globalObject, "webkitURL", {
      configurable: true,
      writable: true,
      value: URL,
    });
  }
};

const Impl = require("../implementations/URL.js");
