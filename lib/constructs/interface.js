"use strict";

const utils = require("../utils.js");
const Attribute = require("./attribute.js");
const Constant = require("./constant.js");
const Iterable = require("./iterable.js");
const AsyncIterable = require("./async-iterable.js");
const Operation = require("./operation.js");
const Types = require("../types.js");
const Overloads = require("../overloads.js");
const Parameters = require("../parameters.js");

function isNamed(idl) {
  return idl.arguments[0].idlType.idlType === "DOMString";
}
function isIndexed(idl) {
  return idl.arguments[0].idlType.idlType === "unsigned long";
}

const defaultObjectLiteralDescriptor = {
  configurable: true,
  enumerable: true,
  writable: true,
};

const defaultClassMethodDescriptor = {
  configurable: true,
  enumerable: false,
  writable: true,
};

class Interface {
  constructor(ctx, idl, opts) {
    this.ctx = ctx;
    this.idl = idl;
    this.name = idl.name;

    this.str = null;
    this.opts = opts;
    this.requires = new utils.RequiresMap(ctx);
    this.included = [];

    this.constructorOperations = [];
    this.operations = new Map();
    this.staticOperations = new Map();
    this.attributes = new Map();
    this.staticAttributes = new Map();
    this.constants = new Map();

    this.indexedGetter = null;
    this.indexedSetter = null;
    this.namedGetter = null;
    this.namedSetter = null;
    this.namedDeleter = null;
    this.stringifier = null;

    this.iterable = null;
    this._analyzed = false;
    this._needsUnforgeablesObject = false;
    this._needsBrandCheck = false;

    this._outputMethods = new Map();
    this._outputStaticMethods = new Map();
    this._outputProperties = new Map();
    this._outputStaticProperties = new Map();

    const global = utils.getExtAttr(this.idl.extAttrs, "Global");
    this.isGlobal = Boolean(global);
    if (global && !global.rhs) {
      throw new Error(
        `[Global] must take an identifier or an identifier list in interface ${this.name}`,
      );
    }

    const exposed = utils.getExtAttr(this.idl.extAttrs, "Exposed");
    if (!exposed) {
      throw new Error(`Interface ${this.name} lacks [Exposed]`);
    }

    if (
      !exposed.rhs ||
      (exposed.rhs.type !== "identifier" && exposed.rhs.type !== "identifier-list")
    ) {
      throw new Error(
        `[Exposed] must take an identifier or an identifier list in interface ${this.name}`,
      );
    }

    if (exposed.rhs.type === "identifier") {
      this.exposed = new Set([exposed.rhs.value]);
    } else {
      this.exposed = new Set(exposed.rhs.value.map((token) => token.value));
    }

    const legacyWindowAlias = utils.getExtAttr(this.idl.extAttrs, "LegacyWindowAlias");
    if (legacyWindowAlias) {
      if (utils.getExtAttr(this.idl.extAttrs, "LegacyNoInterfaceObject")) {
        throw new Error(
          `Interface ${this.name} has [LegacyWindowAlias] and [LegacyNoInterfaceObject]`,
        );
      }

      if (!this.exposed.has("Window")) {
        throw new Error(`Interface ${this.name} has [LegacyWindowAlias] without [Exposed=Window]`);
      }

      if (
        !legacyWindowAlias.rhs ||
        (legacyWindowAlias.rhs.type !== "identifier" &&
          legacyWindowAlias.rhs.type !== "identifier-list")
      ) {
        throw new Error(
          `[LegacyWindowAlias] must take an identifier or an identifier list in interface ${this.name}`,
        );
      }

      if (legacyWindowAlias.rhs.type === "identifier") {
        this.legacyWindowAliases = new Set([legacyWindowAlias.rhs.value]);
      } else {
        this.legacyWindowAliases = new Set(legacyWindowAlias.rhs.value.map((token) => token.value));
      }
    } else {
      this.legacyWindowAliases = null;
    }
  }

  // whence is either "instance", "prototype" or "unforgeables"
  // type is either "regular", "get", or "set"
  addMethod(
    whence,
    propName,
    args,
    body,
    type = "regular",
    {
      configurable = true,
      enumerable = typeof propName === "string",
      writable = type === "regular" ? true : undefined,
    } = {},
  ) {
    if (whence !== "instance" && whence !== "prototype" && whence !== "unforgeables") {
      throw new Error(`Internal error: Invalid whence ${whence}`);
    }
    if (type !== "regular") {
      const existing = this._outputMethods.get(propName);
      if (existing !== undefined) {
        if (type === "get") {
          existing.body[0] = body;
        } else {
          existing.args = args;
          existing.body[1] = body;
        }
        return;
      }

      const pair = new Array(2);
      pair[type === "get" ? 0 : 1] = body;
      body = pair;
      type = "accessor";
    }

    const descriptor = { configurable, enumerable, writable };
    this._outputMethods.set(propName, { whence, type, args, body, descriptor });

    if (whence === "unforgeables" && !this.isGlobal) {
      this._needsUnforgeablesObject = true;
    }
  }

  // type is either "regular", "get", or "set"
  addStaticMethod(
    propName,
    args,
    body,
    type = "regular",
    {
      configurable = true,
      enumerable = typeof propName === "string",
      writable = type === "regular" ? true : undefined,
    } = {},
  ) {
    if (type !== "regular") {
      const existing = this._outputStaticMethods.get(propName);
      if (existing !== undefined) {
        if (type === "get") {
          existing.body[0] = body;
        } else {
          existing.args = args;
          existing.body[1] = body;
        }
        return;
      }

      const pair = new Array(2);
      pair[type === "get" ? 0 : 1] = body;
      body = pair;
      type = "accessor";
    }

    const descriptor = { configurable, enumerable, writable };
    this._outputStaticMethods.set(propName, { type, args, body, descriptor });
  }

  // whence is either "instance" or "prototype"
  addProperty(
    whence,
    propName,
    str,
    { configurable = true, enumerable = typeof propName === "string", writable = true } = {},
  ) {
    if (whence !== "instance" && whence !== "prototype") {
      throw new Error(`Internal error: Invalid whence ${whence}`);
    }
    const descriptor = { configurable, enumerable, writable };
    this._outputProperties.set(propName, { whence, body: str, descriptor });
  }

  addStaticProperty(
    propName,
    str,
    { configurable = true, enumerable = typeof propName === "string", writable = true } = {},
  ) {
    const descriptor = { configurable, enumerable, writable };
    this._outputStaticProperties.set(propName, { body: str, descriptor });
  }

  _analyzeMembers() {
    const handleSpecialOperations = (member) => {
      if (member.type === "operation") {
        if (member.special === "getter") {
          let msg = `Invalid getter ${member.name ? `"${member.name}" ` : ""}on interface ${this.name}`;
          if (member.parent.name !== this.name) {
            msg += ` (defined in ${member.parent.name})`;
          }
          msg += ": ";
          if (member.arguments.length !== 1) {
            throw new Error(`${msg}1 argument should be present, found ${member.arguments.length}`);
          }
          if (isIndexed(member)) {
            if (this.indexedGetter) {
              throw new Error(`${msg}duplicated indexed getter`);
            }
            this.indexedGetter = member;
          } else if (isNamed(member)) {
            this.namedGetter = member;
          } else {
            throw new Error(`${msg}getter is neither indexed nor named`);
          }
        }
        if (member.special === "setter") {
          let msg = `Invalid setter ${member.name ? `"${member.name}" ` : ""}on interface ${this.name}`;
          if (member.parent.name !== this.name) {
            msg += ` (defined in ${member.parent.name})`;
          }
          msg += ": ";

          if (member.arguments.length !== 2) {
            throw new Error(
              `${msg}2 arguments should be present, found ${member.arguments.length}`,
            );
          }
          if (isIndexed(member)) {
            if (this.indexedSetter) {
              throw new Error(`${msg}duplicated indexed setter`);
            }
            this.indexedSetter = member;
          } else if (isNamed(member)) {
            this.namedSetter = member;
          } else {
            throw new Error(`${msg}setter is neither indexed nor named`);
          }
        }
        if (member.special === "deleter") {
          let msg = `Invalid deleter ${member.name ? `"${member.name}" ` : ""}on interface ${this.name}`;
          if (member.parent.name !== this.name) {
            msg += ` (defined in ${member.parent.name})`;
          }
          msg += ": ";

          if (member.arguments.length !== 1) {
            throw new Error(
              `${msg}1 arguments should be present, found ${member.arguments.length}`,
            );
          }
          if (isNamed(member)) {
            this.namedDeleter = member;
          } else {
            throw new Error(`${msg}deleter is not named`);
          }
        }
      }
    };

    for (const member of this.members()) {
      let key;
      switch (member.type) {
        case "constructor": {
          this.constructorOperations.push(member);
          break;
        }
        case "operation": {
          key = member.special === "static" ? "staticOperations" : "operations";
          if (member.name) {
            if (!this[key].has(member.name)) {
              this[key].set(member.name, new Operation(this.ctx, this, member));
            } else {
              this[key].get(member.name).idls.push(member);
            }
          }
          break;
        }
        case "attribute": {
          key = member.special === "static" ? "staticAttributes" : "attributes";
          this[key].set(member.name, new Attribute(this.ctx, this, member));
          break;
        }
        case "const": {
          this.constants.set(member.name, new Constant(this.ctx, this, member));
          break;
        }
        case "iterable": {
          if (this.iterable) {
            throw new Error(`Interface ${this.name} has more than one iterable declaration`);
          }
          this.iterable = member.async
            ? new AsyncIterable(this.ctx, this, member)
            : new Iterable(this.ctx, this, member);
          break;
        }
        default: {
          if (!this.ctx.options.suppressErrors) {
            throw new Error(`Unknown IDL member type "${member.type}" in interface ${this.name}`);
          }
        }
      }

      handleSpecialOperations(member);

      if (member.special === "stringifier") {
        let msg = `Invalid stringifier ${member.name ? `"${member.name}" ` : ""}on interface ${this.name}`;
        if (member.parent.name !== this.name) {
          msg += ` (defined in ${member.parent.name})`;
        }
        msg += ": ";
        if (member.type === "operation") {
          if (!member.idlType) {
            member.idlType = { idlType: "DOMString" };
          }
          if (!member.arguments) {
            member.arguments = [];
          }
          if (member.arguments.length > 0) {
            throw new Error(`${msg}takes more than zero arguments`);
          }
          if (member.idlType.idlType !== "DOMString" || member.idlType.nullable) {
            throw new Error(`${msg}returns something other than a plain DOMString`);
          }
          if (this.stringifier) {
            throw new Error(`${msg}duplicated stringifier`);
          }
          const op = new Operation(this.ctx, this, member);
          op.name = "toString";
          this.operations.set("toString", op);
        } else if (member.type === "attribute") {
          if (member.special === "static") {
            throw new Error(`${msg}keyword cannot be placed on static attribute`);
          }
          const idlType = Types.resolveType(this.ctx, member.idlType);
          if (
            (idlType.idlType !== "DOMString" && idlType.idlType !== "USVString") ||
            idlType.nullable
          ) {
            throw new Error(`${msg}attribute can only be of type DOMString or USVString`);
          }
          // Implemented in Attribute class.
        } else {
          throw new Error(`${msg}keyword placed on incompatible type ${member.type}`);
        }
        this.stringifier = member;
      }
    }
    for (const member of this.inheritedMembers()) {
      if (this.iterable && member.type === "iterable") {
        throw new Error(
          `Iterable interface ${this.name} inherits from another iterable interface ${member.parent.name}`,
        );
      }

      handleSpecialOperations(member);
    }

    // https://heycam.github.io/webidl/#dfn-reserved-identifier
    const forbiddenMembers = new Set(["constructor", "toString"]);
    if (this.iterable) {
      if (!this.iterable.isAsync) {
        if (this.iterable.isValue) {
          if (!this.supportsIndexedProperties) {
            throw new Error(
              `A value iterator cannot be declared on ${this.name} which does not support indexed properties`,
            );
          }
        } else if (this.iterable.isPair && this.supportsIndexedProperties) {
          throw new Error(
            `A pair iterator cannot be declared on ${this.name} which supports indexed properties`,
          );
        }
      }
      for (const n of ["entries", "forEach", "keys", "values"]) {
        forbiddenMembers.add(n);
      }
    }
    for (const member of this.allMembers()) {
      if (forbiddenMembers.has(member.name)) {
        let msg = `${member.name} is forbidden in interface ${this.name}`;
        if (member.parent.name !== this.name) {
          msg += ` (defined in ${member.parent.name})`;
        }
        throw new Error(msg);
      }
    }
  }

  get supportsIndexedProperties() {
    return this.indexedGetter !== null;
  }

  get supportsNamedProperties() {
    return this.namedGetter !== null;
  }

  get isLegacyPlatformObj() {
    return !this.isGlobal && (this.supportsIndexedProperties || this.supportsNamedProperties);
  }

  get hasObservableArrays() {
    for (const name of this.allInterfaces()) {
      for (const member of this.ctx.interfaces.get(name).members()) {
        if (
          member.type === "attribute" &&
          Types.resolveType(this.ctx, member.idlType).generic === "ObservableArray"
        ) {
          return true;
        }
      }
    }
    return false;
  }

  get hasNamedPropertyFastPath() {
    return (
      this.isLegacyPlatformObj &&
      this.supportsNamedProperties &&
      !utils.getExtAttr(this.idl.extAttrs, "LegacyOverrideBuiltins")
    );
  }

  includes(source) {
    const mixin = this.ctx.interfaceMixins.get(source);
    if (!mixin) {
      if (this.ctx.options.suppressErrors) {
        return;
      }
      throw new Error(`${source} interface mixin not found (included in ${this.name})`);
    }

    this.included.push(source);
  }

  generateInstallIteratorPrototype() {
    const { iterable } = this;
    if (!iterable) {
      return;
    }

    if (iterable.isAsync) {
      this.requires.addRaw("newObjectInRealm", "$webidl2js.newObjectInRealm");
      this.str += `
        ctorRegistry["${this.name} AsyncIterator"] =
          Object.create(ctorRegistry["%AsyncIteratorPrototype%"], {
            [Symbol.toStringTag]: {
              value: "${this.name} AsyncIterator",
              configurable: true
            }
          });
        $webidl2js.define(ctorRegistry["${this.name} AsyncIterator"], {
          next() {
            const internal = this && this[$webidl2js.iterInternalSymbol];
            if (!internal) {
              return globalObject.Promise.reject(new globalObject.TypeError("next() called on a value that is not a ${this.name} async iterator object"));
            }

            const nextSteps = () => {
              if (internal.isFinished) {
                return globalObject.Promise.resolve(newObjectInRealm(globalObject, { value: undefined, done: true }));
              }

              const nextPromise = internal.target[$webidl2js.asyncIteratorNext](this);
              return nextPromise.then(
                next => {
                  internal.ongoingPromise = null;
                  if (next === $webidl2js.asyncIteratorEOI) {
                    internal.isFinished = true;
                    return newObjectInRealm(globalObject, { value: undefined, done: true });
                  }`;
      if (iterable.isPair) {
        this.str += `
                  return newObjectInRealm(globalObject, $webidl2js.iteratorResult(next.map($webidl2js.tryWrapperForImpl), internal.kind));
        `;
      } else {
        this.str += `
                  return newObjectInRealm(globalObject, { value: $webidl2js.tryWrapperForImpl(next), done: false });
        `;
      }
      this.str += `
                },
                reason => {
                  internal.ongoingPromise = null;
                  internal.isFinished = true;
                  throw reason;
                }
              );
            };

            internal.ongoingPromise = internal.ongoingPromise ?
              internal.ongoingPromise.then(nextSteps, nextSteps) :
              nextSteps();
            return internal.ongoingPromise;
          },
      `;

      if (iterable.hasReturnSteps) {
        this.str += `
          return(value) {
            const internal = this && this[$webidl2js.iterInternalSymbol];
            if (!internal) {
              return globalObject.Promise.reject(new globalObject.TypeError("return() called on a value that is not a ${this.name} async iterator object"));
            }

            const returnSteps = () => {
              if (internal.isFinished) {
                return globalObject.Promise.resolve(newObjectInRealm(globalObject, { value, done: true }));
              }
              internal.isFinished = true;

              return internal.target[$webidl2js.asyncIteratorReturn](this, value);
            };

            internal.ongoingPromise = internal.ongoingPromise ?
              internal.ongoingPromise.then(returnSteps, returnSteps) :
              returnSteps();
            return internal.ongoingPromise.then(() => newObjectInRealm(globalObject, { value, done: true }));
          }
        `;
      }
      this.str += `
        });
      `;
    } else if (iterable.isPair) {
      this.requires.addRaw("newObjectInRealm", "$webidl2js.newObjectInRealm");
      this.str += `
        ctorRegistry["${this.name} Iterator"] =
          Object.create(ctorRegistry["%IteratorPrototype%"], {
            [Symbol.toStringTag]: {
              configurable: true,
              value: "${this.name} Iterator"
            }
          });
        $webidl2js.define(
          ctorRegistry["${this.name} Iterator"],
          {
            next() {
              const internal = this && this[$webidl2js.iterInternalSymbol];
              if (!internal) {
                throw new globalObject.TypeError("next() called on a value that is not a ${this.name} iterator object");
              }

              const { target, kind, index } = internal;
              const values = Array.from(target);
              const len = values.length;
              if (index >= len) {
                return newObjectInRealm(globalObject, { value: undefined, done: true });
              }

              const pair = values[index];
              internal.index = index + 1;
              return newObjectInRealm(globalObject, $webidl2js.iteratorResult(pair.map($webidl2js.tryWrapperForImpl), kind));
            }
          }
        );
      `;
    }
  }

  // All interfaces an object of this interface implements.
  *allInterfaces(seen = new Set([this.name]), root = this.name) {
    yield this.name;
    if (this.idl.inheritance && this.ctx.interfaces.has(this.idl.inheritance)) {
      if (seen.has(this.idl.inheritance)) {
        throw new Error(`${root} has an inheritance cycle`);
      }
      seen.add(this.idl.inheritance);
      yield* this.ctx.interfaces.get(this.idl.inheritance).allInterfaces(seen, root);
    }
  }

  // Members that will be own properties of this interface's prototype object,
  // i.e. members from this interface and its mixins.
  *members() {
    yield* this.idl.members;
    for (const mixin of this.included) {
      yield* this.ctx.interfaceMixins.get(mixin).idl.members;
    }
  }

  // Members inherited from this interface's prototype chain.
  *inheritedMembers(seen = new Set([this.name]), root = this.name) {
    if (this.idl.inheritance && this.ctx.interfaces.has(this.idl.inheritance)) {
      if (seen.has(this.idl.inheritance)) {
        throw new Error(`${root} has an inheritance cycle`);
      }
      seen.add(this.idl.inheritance);
      yield* this.ctx.interfaces.get(this.idl.inheritance).allMembers(seen, root);
    }
  }

  *allMembers(seen = new Set([this.name]), root = this.name) {
    for (const mixin of this.included) {
      yield* this.ctx.interfaceMixins.get(mixin).idl.members;
    }
    for (const iface of this.allInterfaces(seen, root)) {
      yield* this.ctx.interfaces.get(iface).idl.members;
    }
  }

  generateRequires() {
    this.requires.addRaw("ctorRegistrySymbol", "$webidl2js.ctorRegistrySymbol");

    if (this.idl.inheritance !== null) {
      this.requires.addRelative(this.idl.inheritance);
    }

    this.str = `
      ${this.requires.generate()}

      ${this.str}
    `;
  }

  generateBrandCheck(context, { receiver = "this ?? globalObject", lenient = false } = {}) {
    if (!lenient) {
      this._needsBrandCheck = true;
      return `const $impl = $requireImpl(${receiver}, globalObject, ${JSON.stringify(context)});`;
    }
    return `
      const $impl = $webidl2js.implForWrapperWithInterface(${receiver}, $interfaceDescriptor);
      if ($impl === null) {
        return;
      }
    `;
  }

  generateExport() {
    const parentDescriptor =
      this.idl.inheritance === null ? "" : `() => ${this.idl.inheritance}.interfaceDescriptor`;
    this.str += `
      const $interfaceDescriptor = $webidl2js.createInterfaceDescriptor(${parentDescriptor});
      exports.interfaceDescriptor = $interfaceDescriptor;
    `;

    if (this._needsBrandCheck) {
      this.str += `
        function $requireImpl(wrapper, globalObject, context) {
          return $webidl2js.requireImplForWrapper(wrapper, $interfaceDescriptor, globalObject, interfaceName, context);
        }
      `;
    }

    this.str += `
      exports.is = value => {
        return $webidl2js.implForWrapperWithInterface(value, $interfaceDescriptor) !== null;
      };
      exports.isImpl = value => {
        return $webidl2js.isObject(value) && value instanceof Impl.implementation;
      };
      exports.convert = (globalObject, value, { context = "The provided value" } = {}) => {
        const impl = $webidl2js.implForWrapperWithInterface(value, $interfaceDescriptor);
        if (impl !== null) {
          return impl;
        }
        throw new globalObject.TypeError(\`\${context} is not of type '${this.name}'.\`);
      };
    `;

    if (this.iterable) {
      if (this.iterable.isAsync) {
        this.str += `
          exports.createDefaultAsyncIterator = (globalObject, target, kind) => {
            const ctorRegistry = globalObject[ctorRegistrySymbol];
            const asyncIteratorPrototype = ctorRegistry["${this.name} AsyncIterator"];
            const iterator = Object.create(asyncIteratorPrototype);
            Object.defineProperty(iterator, $webidl2js.iterInternalSymbol, {
              value: { target, kind, ongoingPromise: null, isFinished: false },
              configurable: true
            });
            return iterator;
          };
        `;
      } else if (this.iterable.isPair) {
        this.str += `
          exports.createDefaultIterator = (globalObject, target, kind) => {
            const ctorRegistry = globalObject[ctorRegistrySymbol];
            const iteratorPrototype = ctorRegistry["${this.name} Iterator"];
            const iterator = Object.create(iteratorPrototype);
            Object.defineProperty(iterator, $webidl2js.iterInternalSymbol, {
              value: { target, kind, index: 0 },
              configurable: true
            });
            return iterator;
          };
        `;
      }
    }
  }

  generateLegacyProxyHandler() {
    const hasIndexedSetter = this.indexedSetter !== null;
    const hasNamedSetter = this.namedSetter !== null;
    const hasNamedDeleter = this.namedDeleter !== null;
    const overrideBuiltins = Boolean(utils.getExtAttr(this.idl.extAttrs, "LegacyOverrideBuiltins"));

    const supportsPropertyIndex = (O, index, indexedValue) => {
      let unsupportedValue = utils.getExtAttr(
        this.indexedGetter.extAttrs,
        "WebIDL2JSValueAsUnsupported",
      );
      if (unsupportedValue) {
        unsupportedValue = unsupportedValue.rhs.value;
      }
      if (unsupportedValue) {
        const func = this.indexedGetter.name
          ? `.${this.indexedGetter.name}`
          : "[$webidl2js.indexedGet]";
        const value = indexedValue || `${O}${func}(${index})`;
        return `${value} !== ${unsupportedValue}`;
      }
      return `${O}[$webidl2js.supportsPropertyIndex](${index})`;
    };

    const supportsPropertyName = (O, P, namedValue) => {
      let unsupportedValue = utils.getExtAttr(
        this.namedGetter.extAttrs,
        "WebIDL2JSValueAsUnsupported",
      );
      if (unsupportedValue) {
        unsupportedValue = unsupportedValue.rhs.value;
      }
      if (unsupportedValue) {
        const func = this.namedGetter.name ? `.${this.namedGetter.name}` : "[$webidl2js.namedGet]";
        const value = namedValue || `${O}${func}(${P})`;
        return `${value} !== ${unsupportedValue}`;
      }
      return `${O}[$webidl2js.supportsPropertyName](${P})`;
    };

    // "named property visibility algorithm"
    // If `supports` is true then skip the supportsPropertyName check.
    function namedPropertyVisible(P, O, supports = false) {
      const conditions = [];
      if (!supports) {
        conditions.push(supportsPropertyName("impl", P));
      }
      if (overrideBuiltins) {
        conditions.push(`!Object.hasOwn(${O}, ${P})`);
      } else {
        // TODO: create a named properties object.
        conditions.push(`!(${P} in ${O})`);
      }
      return conditions.join(" && ");
    }

    const generatePropertyLookup = ({ indexedResult, namedResult }) => {
      const suppressNamedPropertiesForIndexes =
        this.supportsIndexedProperties && this.supportsNamedProperties;
      let output = suppressNamedPropertiesForIndexes ? "let ignoreNamedProps = false;\n" : "";

      if (this.supportsIndexedProperties) {
        const func = this.indexedGetter.name
          ? `.${this.indexedGetter.name}`
          : "[$webidl2js.indexedGet]";
        let lookup;
        if (utils.getExtAttr(this.indexedGetter.extAttrs, "WebIDL2JSValueAsUnsupported")) {
          lookup = `
            const indexedValue = impl${func}(index);
            if (${supportsPropertyIndex("impl", "index", "indexedValue")}) {
              ${indexedResult("indexedValue")}
            }
          `;
        } else {
          lookup = `
            if (${supportsPropertyIndex("impl", "index")}) {
              const indexedValue = impl${func}(index);
              ${indexedResult("indexedValue")}
            }
          `;
        }

        output += `
          if ($webidl2js.isArrayIndexPropName(P)) {
            const index = P >>> 0;
            ${lookup}
            ${suppressNamedPropertiesForIndexes ? "ignoreNamedProps = true;" : ""}
          }
        `;
      }

      if (this.supportsNamedProperties) {
        const func = this.namedGetter.name ? `.${this.namedGetter.name}` : "[$webidl2js.namedGet]";
        let lookup;
        if (utils.getExtAttr(this.namedGetter.extAttrs, "WebIDL2JSValueAsUnsupported")) {
          lookup = `
            const namedValue = impl${func}(P);
            if (${supportsPropertyName("impl", "P", "namedValue")} &&
                ${namedPropertyVisible("P", "target", true)}) {
              ${namedResult("namedValue")}
            }
          `;
        } else {
          lookup = `
            if (${namedPropertyVisible("P", "target", false)}) {
              const namedValue = impl${func}(P);
              ${namedResult("namedValue")}
            }
          `;
        }

        const conditions = [];
        if (suppressNamedPropertiesForIndexes) {
          conditions.push("!ignoreNamedProps");
        }
        if (this.hasNamedPropertyFastPath) {
          if (this.idl.inheritance) {
            conditions.push("!this._hasPrototypeProperty(target, P)");
          } else {
            // The identity check only inspects an ordinary target, and `hasOwn()` only inspects the
            // captured ordinary prototype. Never walk an unrecognized prototype or invoke an accessor.
            conditions.push(`!(this._interfacePrototype !== null &&
              Object.getPrototypeOf(target) === this._interfacePrototype &&
              Object.hasOwn(this._interfacePrototype, P))`);
          }
        }
        if (conditions.length > 0) {
          output += `
            if (${conditions.join(" && ")}) {
              ${lookup}
            }
          `;
        } else {
          output += lookup;
        }
      }

      return output;
    };

    // "invoke an indexed property setter"
    const invokeIndexedSetter = (O, P, V) => {
      const arg = this.indexedSetter.arguments[1];
      const conv = Types.generateTypeConversion(
        this.ctx,
        "indexedValue",
        arg.idlType,
        arg.extAttrs,
        this.name,
        `Failed to set the \${index} property on '${this.name}': The provided value`,
      );
      this.requires.merge(conv.requires);

      const prolog = `
        const index = ${P} >>> 0;
        let indexedValue = ${V};
        ${conv.body}
      `;

      let invocation;
      if (!this.indexedSetter.name) {
        invocation = `
          const creating = !(${supportsPropertyIndex(O, "index")});
          if (creating) {
            ${O}[$webidl2js.indexedSetNew](index, indexedValue);
          } else {
            ${O}[$webidl2js.indexedSetExisting](index, indexedValue);
          }
        `;
      } else {
        invocation = `
          ${O}.${this.indexedSetter.name}(index, indexedValue);
        `;
      }

      if (utils.hasCEReactions(this.indexedSetter)) {
        invocation = this.ctx.invokeProcessCEReactions(invocation, {
          requires: this.requires,
        });
      }

      return prolog + invocation;
    };

    // "invoke a named property setter"
    const invokeNamedSetter = (O, P, V) => {
      const arg = this.namedSetter.arguments[1];
      const conv = Types.generateTypeConversion(
        this.ctx,
        "namedValue",
        arg.idlType,
        arg.extAttrs,
        this.name,
        `Failed to set the '\${${P}}' property on '${this.name}': The provided value`,
      );
      this.requires.merge(conv.requires);

      const prolog = `
        let namedValue = ${V};
        ${conv.body}
      `;

      let invocation;
      if (!this.namedSetter.name) {
        invocation = `
          const creating = !(${supportsPropertyName(O, P)});
          if (creating) {
            ${O}[$webidl2js.namedSetNew](${P}, namedValue);
          } else {
            ${O}[$webidl2js.namedSetExisting](${P}, namedValue);
          }
        `;
      } else {
        invocation = `
          ${O}.${this.namedSetter.name}(${P}, namedValue);
        `;
      }

      if (utils.hasCEReactions(this.namedSetter)) {
        invocation = this.ctx.invokeProcessCEReactions(invocation, {
          requires: this.requires,
        });
      }

      return prolog + invocation;
    };

    const prototypeParameter = this.idl.inheritance ? "interfacePrototypes" : "interfacePrototype";
    this.str += `
      const proxyHandlerCache = new WeakMap();
      class ProxyHandler {
        constructor(globalObject${this.hasNamedPropertyFastPath ? `, ${prototypeParameter}` : ""}) {
          this._globalObject = globalObject;${this.hasNamedPropertyFastPath ? `\nthis._${prototypeParameter} = ${prototypeParameter};` : ""}
        }
    `;

    if (this.hasNamedPropertyFastPath && this.idl.inheritance) {
      this.str += `
        _hasPrototypeProperty(target, P) {
          // The prototypes captured during installation are ordinary. Check each live link before
          // inspecting the next prototype so later changes cannot introduce observable Proxy traps.
          for (let i = 0; i < this._interfacePrototypes.length; ++i) {
            const prototype = this._interfacePrototypes[i];
            if (Object.getPrototypeOf(target) !== prototype) {
              return false;
            }
            if (Object.hasOwn(prototype, P)) {
              return true;
            }
            target = prototype;
          }
          return false;
        }
      `;
    }

    // [[Get]] (necessary because of proxy semantics)
    this.str += `
        get(target, P, receiver) {
          if (typeof P === "symbol") {
            return Reflect.get(target, P, receiver);
          }
          const impl = $webidl2js.implForWrapper(target);
          ${generatePropertyLookup({
            indexedResult: (value) => `return $webidl2js.tryWrapperForImpl(${value});`,
            namedResult: (value) => `return $webidl2js.tryWrapperForImpl(${value});`,
          })}
          return Reflect.get(target, P, receiver);
        }
    `;

    // [[HasProperty]] (necessary because of proxy semantics)
    this.str += `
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
    `;

    // [[OwnPropertyKeys]]
    // Loosely defined by https://heycam.github.io/webidl/#legacy-platform-object-property-enumeration, but with finer
    // points tuned according to Firefox until https://github.com/heycam/webidl/issues/400 is resolved.
    this.str += `
        ownKeys(target) {
          const impl = $webidl2js.implForWrapper(target);
          const keys = new Set();
    `;
    if (this.supportsIndexedProperties) {
      this.str += `
          for (const key of impl[$webidl2js.supportedPropertyIndices]) {
            keys.add(\`\${key}\`);
          }
      `;
    }
    if (this.supportsNamedProperties) {
      this.str += `
          for (const key of impl[$webidl2js.supportedPropertyNames]) {
            if (${namedPropertyVisible("key", "target", true)}) {
              keys.add(\`\${key}\`);
            }
          }
      `;
    }
    this.str += `
          for (const key of Reflect.ownKeys(target)) {
            keys.add(key);
          }
          return [...keys];
        }
    `;

    // [[GetOwnProperty]]
    const namedEnumerable = !utils.getExtAttr(
      this.idl.extAttrs,
      "LegacyUnenumerableNamedProperties",
    );
    this.str += `
        getOwnPropertyDescriptor(target, P) {
          if (typeof P === "symbol") {
            return Reflect.getOwnPropertyDescriptor(target, P);
          }
          const impl = $webidl2js.implForWrapper(target);
          ${generatePropertyLookup({
            indexedResult: (value) => `return {
              writable: ${hasIndexedSetter},
              enumerable: true,
              configurable: true,
              value: $webidl2js.tryWrapperForImpl(${value})
            };`,
            namedResult: (value) => `return {
              writable: ${hasNamedSetter},
              enumerable: ${namedEnumerable},
              configurable: true,
              value: $webidl2js.tryWrapperForImpl(${value})
            };`,
          })}
          return Reflect.getOwnPropertyDescriptor(target, P);
        }
    `;

    // [[Set]]
    this.str += `
        set(target, P, V, receiver) {
          if (typeof P === "symbol") {
            return Reflect.set(target, P, V, receiver);
          }
          const impl = $webidl2js.implForWrapper(target);
          // The \`receiver\` argument refers to the Proxy exotic object or an object
          // that inherits from it, whereas \`target\` refers to the Proxy target:
          if ($webidl2js.wrapperForImpl(impl) === receiver) {
    `;

    this.str += `
        const globalObject = this._globalObject;
    `;

    if (this.supportsIndexedProperties && hasIndexedSetter) {
      this.str += `
          if ($webidl2js.isArrayIndexPropName(P)) {
            ${invokeIndexedSetter("impl", "P", "V")}
            return true;
          }
      `;
    }
    if (this.supportsNamedProperties && hasNamedSetter) {
      this.str += `
          if (typeof P === "string") {
            ${invokeNamedSetter("impl", "P", "V")}
            return true;
          }
      `;
    }

    this.str += `
          }
          let ownDesc;
    `;
    if (this.supportsIndexedProperties) {
      this.str += `
          if ($webidl2js.isArrayIndexPropName(P)) {
            const index = P >>> 0;
      `;

      const func = this.indexedGetter.name
        ? `.${this.indexedGetter.name}`
        : "[$webidl2js.indexedGet]";
      let preamble = "";
      let condition;
      if (utils.getExtAttr(this.indexedGetter.extAttrs, "WebIDL2JSValueAsUnsupported")) {
        this.str += `const indexedValue = impl${func}(index);`;
        condition = supportsPropertyIndex("impl", "index", "indexedValue");
      } else {
        preamble = `const indexedValue = impl${func}(index);`;
        condition = supportsPropertyIndex("impl", "index");
      }

      this.str += `
            if (${condition}) {
              ${preamble}
              ownDesc = {
                writable: ${hasIndexedSetter},
                enumerable: true,
                configurable: true,
                value: $webidl2js.tryWrapperForImpl(indexedValue)
              };
            }
          }
      `;
    }
    this.str += `
          if (ownDesc === undefined) {
            ownDesc = Reflect.getOwnPropertyDescriptor(target, P);
          }
          return $webidl2js.ordinarySetWithOwnDescriptor(target, P, V, receiver, ownDesc);
        }
    `;

    // [[DefineOwnProperty]]
    this.str += `
        defineProperty(target, P, desc) {
          if (typeof P === "symbol") {
            return Reflect.defineProperty(target, P, desc);
          }
          const impl = $webidl2js.implForWrapper(target);
    `;

    this.str += `
        const globalObject = this._globalObject;
    `;

    if (this.supportsIndexedProperties) {
      this.str += `
          if ($webidl2js.isArrayIndexPropName(P)) {
      `;
      if (hasIndexedSetter) {
        this.str += `
            if (desc.get || desc.set) {
              return false;
            }
            ${invokeIndexedSetter("impl", "P", "desc.value")}
            return true;
        `;
      } else {
        this.str += `
            return false;
        `;
      }
      this.str += `
          }
      `;
    }
    let needFallback = false;
    if (this.supportsNamedProperties && !this.isGlobal) {
      const unforgeable = new Set();
      for (const m of this.allMembers()) {
        if (
          (m.type === "attribute" || m.type === "operation") &&
          m.special !== "static" &&
          utils.getExtAttr(m.extAttrs, "LegacyUnforgeable")
        ) {
          unforgeable.add(m.name);
        }
      }
      if (unforgeable.size > 0) {
        needFallback = true;
        this.str += `if (!${JSON.stringify([...unforgeable])}.includes(P)) {`;
      }
      if (!overrideBuiltins) {
        needFallback = true;
        this.str += "if (!Object.hasOwn(target, P)) {";
      }

      if (!hasNamedSetter) {
        needFallback = true;
        this.str += `
          const creating = !(${supportsPropertyName("impl", "P")});
          if (!creating) {
            return false;
          }
        `;
      } else {
        this.str += `
          if (desc.get || desc.set) {
            return false;
          }
          ${invokeNamedSetter("impl", "P", "desc.value")}
          return true;
        `;
      }

      if (!overrideBuiltins) {
        this.str += "}";
      }
      if (unforgeable.size > 0) {
        this.str += "}";
      }
    } else {
      needFallback = true;
    }
    if (needFallback) {
      // Spec says to set configurable to true, but doing so will make Proxy's trap throw and also fail WPT.
      // if (!this.isGlobal) {
      //   this.str += `
      //     desc.configurable = true;
      //   `;
      // }
      this.str += `
          return Reflect.defineProperty(target, P, desc);
      `;
    }
    this.str += `
        }
    `;

    // [[Delete]]
    this.str += `
        deleteProperty(target, P) {
          if (typeof P === "symbol") {
            return Reflect.deleteProperty(target, P);
          }
          const impl = $webidl2js.implForWrapper(target);
    `;

    this.str += `
        const globalObject = this._globalObject;
    `;

    if (this.supportsIndexedProperties) {
      this.str += `
          if ($webidl2js.isArrayIndexPropName(P)) {
            const index = P >>> 0;
            return !(${supportsPropertyIndex("impl", "index")});
          }
      `;
    }
    if (this.supportsNamedProperties && !this.isGlobal) {
      this.str += `
          if (${namedPropertyVisible("P", "target")}) {
      `;
      if (!hasNamedDeleter) {
        this.str += `
            return false;
        `;
      } else {
        let invocation;
        const func = this.namedDeleter.name
          ? `.${this.namedDeleter.name}`
          : "[$webidl2js.namedDelete]";

        if (this.namedDeleter.idlType.idlType === "bool") {
          invocation = `
            return impl${func}(P);
          `;
        } else {
          invocation = `
            impl${func}(P);
            return true;
          `;
        }

        if (utils.hasCEReactions(this.namedDeleter)) {
          invocation = this.ctx.invokeProcessCEReactions(invocation, {
            requires: this.requires,
          });
        }

        this.str += invocation;
      }
      this.str += `
          }
      `;
    }
    this.str += `
          return Reflect.deleteProperty(target, P);
        }
    `;

    // [[PreventExtensions]]
    this.str += `
        preventExtensions() {
          return false;
        }
    `;

    this.str += `
      };
    `;
  }

  generateIface() {
    const { _needsUnforgeablesObject } = this;
    const setup = this.hasNamedPropertyFastPath ? "setup" : "exports.setup";

    this.str += `
      function makeWrapper(globalObject, newTarget) {
        let proto;
        if (newTarget !== undefined) {
          proto = newTarget.prototype;
        }

        if (!$webidl2js.isObject(proto)) {
          proto = globalObject[ctorRegistrySymbol]["${this.name}"].prototype;
        }

        return Object.create(proto);
      }
    `;

    let setWrapperToProxy = ``;
    if (this.isLegacyPlatformObj) {
      this.str += `
        function makeProxy(wrapper, impl, globalObject${this.hasNamedPropertyFastPath ? ", isOrdinary" : ""}) {
      `;
      if (this.hasNamedPropertyFastPath) {
        this.str += `
          const handlers = proxyHandlerCache.get(globalObject);
          const proxyHandler = isOrdinary ? handlers.ordinary : handlers.other;`;
      } else {
        this.str += `
          let proxyHandler = proxyHandlerCache.get(globalObject);
          if (proxyHandler === undefined) {
            proxyHandler = new ProxyHandler(globalObject);
            proxyHandlerCache.set(globalObject, proxyHandler);
          }`;
      }
      this.str += `
          // The target needs an implementation for proxy traps, but only the final proxy gets the interface brand.
          $webidl2js.registerWrapper(wrapper, impl, undefined);
          return new Proxy(wrapper, proxyHandler);
        }
      `;

      setWrapperToProxy = `
        wrapper = makeProxy(wrapper, impl, globalObject${this.hasNamedPropertyFastPath ? ", isOrdinary" : ""});`;
    }

    this.str += `
      exports.create = (globalObject, constructorArgs, privateData) => {
        const wrapper = makeWrapper(globalObject);
        return ${setup}(wrapper, globalObject, constructorArgs, privateData${this.hasNamedPropertyFastPath ? ", true" : ""});
      };

      exports.createImpl = (globalObject, constructorArgs, privateData) => {
        const wrapper = exports.create(globalObject, constructorArgs, privateData);
        return $webidl2js.implForWrapper(wrapper);
      };
    `;

    if (_needsUnforgeablesObject) {
      this.generateUnforgeablesObject();
    }

    this.str += `
      exports._internalSetup = (wrapper, globalObject) => {
    `;

    if (this.idl.inheritance) {
      this.str += `
        ${this.idl.inheritance}._internalSetup(wrapper, globalObject);
      `;
    }

    if (_needsUnforgeablesObject) {
      this.str += `
        $webidl2js.define(wrapper, getUnforgeables(globalObject));
      `;
    }

    this.generateOnInstance();

    this.str += `
      };
    `;

    if (this.hasObservableArrays) {
      this.str += `exports._initializeObservableArrays = (impl, globalObject) => {`;
      const parent = this.ctx.interfaces.get(this.idl.inheritance);
      if (parent?.hasObservableArrays) {
        this.str += `${this.idl.inheritance}._initializeObservableArrays(impl, globalObject);`;
      }
      for (const attribute of this.attributes.values()) {
        if (attribute.observableArrayType) {
          const data = attribute.generateObservableArraySetup();
          this.requires.merge(data.requires);
          this.str += data.body;
        }
      }
      this.str += `};`;
    }

    const initializeObservableArrays = this.hasObservableArrays
      ? "\nexports._initializeObservableArrays(impl, globalObject);"
      : "";
    this.str += `
      ${this.hasNamedPropertyFastPath ? "const setup" : "exports.setup"} =
          (wrapper, globalObject, constructorArgs = [], privateData = {}${this.hasNamedPropertyFastPath ? ", isOrdinary = false" : ""}) => {
        privateData.wrapper = wrapper;

        exports._internalSetup(wrapper, globalObject);
        const impl = new Impl.implementation(globalObject, constructorArgs, privateData);
        ${setWrapperToProxy}

        $webidl2js.registerWrapper(wrapper, impl, $interfaceDescriptor);
        impl[$webidl2js.wrapperSymbol] = wrapper;${initializeObservableArrays}
        if (Impl.init) {
          Impl.init(impl);
        }
        return wrapper;
      };
      ${this.hasNamedPropertyFastPath ? "exports.setup = setup;" : ""}

      exports.new = (globalObject, newTarget) => {
        ${this.isLegacyPlatformObj ? "let" : "const"} wrapper = makeWrapper(globalObject, newTarget);

        exports._internalSetup(wrapper, globalObject);
        const impl = Object.create(Impl.implementation.prototype);
        ${this.hasNamedPropertyFastPath ? "wrapper = makeProxy(wrapper, impl, globalObject, true);" : setWrapperToProxy}

        $webidl2js.registerWrapper(wrapper, impl, $interfaceDescriptor);
        impl[$webidl2js.wrapperSymbol] = wrapper;${initializeObservableArrays}
        if (Impl.init) {
          Impl.init(impl);
        }
        return impl;
      }
    `;
  }

  addConstructor() {
    const overloads = Overloads.getEffectiveOverloads("constructor", this.name, 0, this);

    let body;
    let argNames = [];

    if (overloads.length > 0) {
      let minConstructor = overloads[0];
      for (let i = 1; i < overloads.length; ++i) {
        if (overloads[i].nameList.length < minConstructor.nameList.length) {
          minConstructor = overloads[i];
        }
      }
      argNames = minConstructor.nameList;

      const conversions = Parameters.generateOverloadConversions(
        this.ctx,
        "constructor",
        this.name,
        this,
        `Failed to construct '${this.name}': `,
      );
      this.requires.merge(conversions.requires);

      const setupArgs = [
        "Object.create(new.target.prototype)",
        "globalObject",
        conversions.hasArgs ? "args" : "undefined",
      ];
      const ordinaryWrapperArgs = this.hasNamedPropertyFastPath ? ", undefined, true" : "";

      body = `
        ${conversions.body}
        return ${this.hasNamedPropertyFastPath ? "setup" : "exports.setup"}(${utils.formatArgs(setupArgs)}${ordinaryWrapperArgs});
      `;
    } else {
      body = `
        throw new globalObject.TypeError("Illegal constructor");
      `;
    }

    if (utils.getExtAttr(this.idl.extAttrs, "HTMLConstructor")) {
      body = this.ctx.invokeProcessHTMLConstructor(body, {
        requires: this.requires,
      });
    }

    this.addMethod("prototype", "constructor", argNames, body, "regular", { enumerable: false });
  }

  get defaultWhence() {
    return this.isGlobal ? "instance" : "prototype";
  }

  addIteratorMethod() {
    // TODO maplike setlike
    // Don't bother checking "length" attribute as interfaces that support indexed properties must implement one.
    // "Has value iterator" implies "supports indexed properties".
    if (this.supportsIndexedProperties) {
      this.addProperty(
        this.defaultWhence,
        Symbol.iterator,
        "globalObject.Array.prototype[Symbol.iterator]",
      );
    }
  }

  addAllMethodsProperties() {
    this.addConstructor();

    this.addProperty("prototype", Symbol.toStringTag, JSON.stringify(this.name), {
      writable: false,
    });

    const unscopables = Object.create(null);
    for (const member of this.members()) {
      if (utils.getExtAttr(member.extAttrs, "Unscopable")) {
        unscopables[member.name] = true;
      }
    }
    if (Object.keys(unscopables).length > 0) {
      // eslint-disable-next-line no-proto
      unscopables.__proto__ = null;
      this.addProperty("prototype", Symbol.unscopables, JSON.stringify(unscopables), {
        writable: false,
      });
    }

    for (const member of [...this.operations.values(), ...this.staticOperations.values()]) {
      const data = member.generate();
      this.requires.merge(data.requires);
    }
    this.addIteratorMethod();
    if (this.iterable) {
      const data = this.iterable.generate();
      this.requires.merge(data.requires);
    }

    for (const member of [
      ...this.attributes.values(),
      ...this.staticAttributes.values(),
      ...this.constants.values(),
    ]) {
      const data = member.generate();
      this.requires.merge(data.requires);
    }
  }

  generateOffInstanceMethods() {
    const addOne = (name, args, body) => {
      this.str += `
        ${name}(${utils.formatArgs(args)}) {${body}}
      `;
    };

    for (const [name, { whence, type, args, body }] of this._outputMethods) {
      if (whence !== "prototype") {
        continue;
      }

      const propName = utils.stringifyPropertyKey(name);
      if (type === "regular") {
        addOne(propName, args, body);
      } else {
        if (body[0] !== undefined) {
          addOne(`get ${propName}`, [], body[0]);
        }
        if (body[1] !== undefined) {
          addOne(`set ${propName}`, args, body[1]);
        }
      }
    }

    for (const [name, { type, args, body }] of this._outputStaticMethods) {
      const propName = utils.stringifyPropertyKey(name);
      if (type === "regular") {
        addOne(`static ${propName}`, args, body);
      } else {
        if (body[0] !== undefined) {
          addOne(`static get ${propName}`, [], body[0]);
        }
        if (body[1] !== undefined) {
          addOne(`static set ${propName}`, args, body[1]);
        }
      }
    }
  }

  generateClassProperties({ isStatic }) {
    const methods = isStatic ? this._outputStaticMethods : this._outputMethods;
    const properties = isStatic ? this._outputStaticProperties : this._outputProperties;
    const target = isStatic ? this.name : `${this.name}.prototype`;
    const enumerable = [];
    const props = new Map();

    for (const [name, { whence, type, descriptor }] of methods) {
      if (!isStatic && whence !== "prototype") {
        continue;
      }

      // JavaScript class syntax makes methods and accessors non-enumerable. For most Web IDL
      // operations and attributes, enumerability is the only thing we need to change.
      //
      // Generating an entry like `abort: { enumerable: true }` for each such member in the
      // `Object.defineProperties()` call below would make jsdom build thousands of descriptor
      // objects for every new window. V8 can speed up repeated evaluations of an object
      // literal by cloning a cached template, but the clone still includes copies of the
      // nested descriptor objects.
      //
      // In jsdom benchmarks on Node.js 26, passing the names to `$webidl2js.makeEnumerable()` was
      // faster than `Object.defineProperties()` even when we built the descriptor table only
      // once per module.
      if (
        typeof name === "string" &&
        descriptor.enumerable &&
        descriptor.configurable &&
        (type === "accessor" || descriptor.writable)
      ) {
        enumerable.push(name);
        continue;
      }

      const modifier = utils.getPropertyDescriptorModifier(
        defaultClassMethodDescriptor,
        descriptor,
        type,
      );
      if (modifier !== undefined) {
        props.set(utils.stringifyPropertyKey(name), modifier);
      }
    }

    for (const [name, { whence, body, descriptor }] of properties) {
      if (!isStatic && whence !== "prototype") {
        continue;
      }

      const modifier = utils.getPropertyDescriptorModifier(
        utils.defaultDefinePropertyDescriptor,
        descriptor,
        "regular",
        body,
      );
      props.set(utils.stringifyPropertyKey(name), modifier);
    }

    if (enumerable.length > 0) {
      // Each call to `install()` creates a fresh class, but the names are the same for every
      // global. Emit the array once at module scope so all installations can reuse it.
      const names = isStatic ? "$enumerableStaticMembers" : "$enumerablePrototypeMembers";
      this.requires.addRaw(names, JSON.stringify(enumerable));
      this.str += `$webidl2js.makeEnumerable(${target}, ${names});`;
    }

    if (props.size > 0) {
      const descriptors = [...props].map(([name, body]) => `${name}: ${body}`);
      this.str += `Object.defineProperties(${target}, { ${descriptors.join(", ")} });`;
    }
  }

  generateOnInstance() {
    const { isGlobal } = this;
    const methods = [];
    const props = new Map();

    function addOne(name, args, body) {
      methods.push(`
        ${name}(${utils.formatArgs(args)}) {${body}}
      `);
    }

    for (const [name, { whence, type, args, body, descriptor }] of this._outputMethods) {
      if (whence !== "instance" && (whence !== "unforgeables" || !isGlobal)) {
        continue;
      }

      const propName = utils.stringifyPropertyKey(name);
      if (type === "regular") {
        addOne(propName, args, body);
      } else {
        if (body[0] !== undefined) {
          addOne(`get ${propName}`, [], body[0]);
        }
        if (body[1] !== undefined) {
          addOne(`set ${propName}`, args, body[1]);
        }
      }

      const descriptorModifier = utils.getPropertyDescriptorModifier(
        defaultObjectLiteralDescriptor,
        descriptor,
        type,
      );
      if (descriptorModifier === undefined) {
        continue;
      }
      props.set(utils.stringifyPropertyKey(name), descriptorModifier);
    }

    for (const [name, { whence, body, descriptor }] of this._outputProperties) {
      if (whence !== "instance") {
        continue;
      }

      const propName = utils.stringifyPropertyKey(name);
      methods.push(`${propName}: ${body}`);

      const descriptorModifier = utils.getPropertyDescriptorModifier(
        defaultObjectLiteralDescriptor,
        descriptor,
        "regular",
      );
      if (descriptorModifier === undefined) {
        continue;
      }
      props.set(propName, descriptorModifier);
    }

    const propStrs = [...props].map(([name, body]) => `${name}: ${body}`);
    if (methods.length > 0) {
      this.str += `
        $webidl2js.define(wrapper, {
          ${methods.join(", ")}
        });
      `;
    }
    if (propStrs.length > 0) {
      this.str += `
        Object.defineProperties(
          wrapper,
          { ${propStrs.join(", ")} }
        );
      `;
    }
  }

  generateUnforgeablesObject() {
    const methods = [];
    const props = new Map();

    function addOne(name, args, body) {
      methods.push(`
        ${name}(${utils.formatArgs(args)}) {${body}}
      `);
    }

    for (const [name, { whence, type, args, body, descriptor }] of this._outputMethods) {
      if (whence !== "unforgeables") {
        continue;
      }

      const propName = utils.stringifyPropertyKey(name);
      if (type === "regular") {
        addOne(propName, args, body);
      } else {
        if (body[0] !== undefined) {
          addOne(`get ${propName}`, [], body[0]);
        }
        if (body[1] !== undefined) {
          addOne(`set ${propName}`, args, body[1]);
        }
      }

      const descriptorModifier = utils.getPropertyDescriptorModifier(
        defaultObjectLiteralDescriptor,
        descriptor,
        type,
      );
      if (descriptorModifier === undefined) {
        continue;
      }
      props.set(utils.stringifyPropertyKey(name), descriptorModifier);
    }

    this.str += `
      function getUnforgeables(globalObject) {
        let unforgeables = unforgeablesMap.get(globalObject);
        if (unforgeables === undefined) {
          unforgeables = Object.create(null);
    `;

    if (methods.length > 0) {
      this.str += `$webidl2js.define(unforgeables, { ${methods.join(", ")} });`;
    }

    if (props.size > 0) {
      const propStrs = [...props].map(([name, body]) => `${name}: ${body}`);
      this.str += `
          Object.defineProperties(unforgeables, {
            ${propStrs.join(", ")}
          });`;
    }

    this.str += `
          unforgeablesMap.set(globalObject, unforgeables);
        }
        return unforgeables;
      }
    `;
  }

  generateInstall() {
    const { idl, name } = this;

    if (this._needsUnforgeablesObject) {
      this.str += `
        const unforgeablesMap = new WeakMap();`;
    }

    this.str += `
      const exposed = new Set(${JSON.stringify([...this.exposed])});

      exports.install = (globalObject, globalNames) => {
        if (!globalNames.some(globalName => exposed.has(globalName))) {
          return;
        }

        const ctorRegistry = $webidl2js.initCtorRegistry(globalObject);
    `;

    const ext = idl.inheritance ? ` extends globalObject.${idl.inheritance}` : "";

    this.str += `class ${name}${ext} {`;
    this.generateOffInstanceMethods();
    this.str += "}";

    const isLegacyNoInterfaceObject = Boolean(
      utils.getExtAttr(idl.extAttrs, "LegacyNoInterfaceObject"),
    );
    if (isLegacyNoInterfaceObject) {
      this.str += `delete ${name}.constructor;`;
    }

    this.generateClassProperties({ isStatic: false });
    this.generateClassProperties({ isStatic: true });

    this.str += `
        ctorRegistry[interfaceName] = ${name};
    `;

    if (this.hasNamedPropertyFastPath) {
      const prototypeArgument = this.idl.inheritance
        ? `[${[...this.allInterfaces()].map((iface) => `ctorRegistry["${iface}"].prototype`).join(", ")}]`
        : `${name}.prototype`;
      this.str += `
        // Only internally created wrappers have targets known to be ordinary objects. Caller-supplied
        // wrappers passed to \`setup()\` can be proxies, so their handlers must not probe the target's prototype.
        proxyHandlerCache.set(globalObject, {
          ordinary: new ProxyHandler(globalObject, ${prototypeArgument}),
          other: new ProxyHandler(globalObject, ${this.idl.inheritance ? "[]" : "null"})
        });
      `;
    }

    this.generateInstallIteratorPrototype();

    if (!isLegacyNoInterfaceObject) {
      this.str += `
        Object.defineProperty(globalObject, interfaceName, {
          configurable: true,
          writable: true,
          value: ${name}
        });
      `;

      if (this.legacyWindowAliases) {
        this.str += `
          if (globalNames.includes("Window")) {
        `;

        for (const legacyWindowAlias of this.legacyWindowAliases) {
          this.str += `
            Object.defineProperty(globalObject, "${legacyWindowAlias}", {
              configurable: true,
              writable: true,
              value: ${name}
            });
          `;
        }

        this.str += `
          }
        `;
      }
    }

    this.str += `
      };
    `;
  }

  generate() {
    this.str += `
      const interfaceName = "${this.name}";
    `;

    this.generateExport();
    this.generateIface();
    this.generateInstall();

    if (this.isLegacyPlatformObj) {
      this.generateLegacyProxyHandler();
    }

    this.generateRequires();
  }

  toString() {
    this.str = "";
    if (!this._analyzed) {
      this._analyzed = true;
      this._analyzeMembers();
    }
    this.addAllMethodsProperties();
    this.generate();
    return this.str;
  }
}

Interface.prototype.type = "interface";

module.exports = Interface;
