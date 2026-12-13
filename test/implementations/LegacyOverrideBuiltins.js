"use strict";

const webidl2js = require("../output/webidl2js-api.js");

exports.implementation = class LegacyOverrideBuiltinsImpl {
  constructor(globalObject, constructorArgs, { entries = {} }) {
    this._entries = entries;
  }

  [webidl2js.supportsPropertyName](name) {
    return Object.hasOwn(this._entries, name);
  }

  [webidl2js.namedGet](name) {
    return this._entries[name];
  }
};
