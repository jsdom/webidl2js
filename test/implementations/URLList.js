"use strict";

const webidl2js = require("../output/webidl2js-api.js");

exports.implementation = class URLListImpl {
  constructor(globalObject, constructorArgs, { values = [] }) {
    this._values = values;
  }

  get length() {
    return this._values.length;
  }

  [webidl2js.supportsPropertyIndex](index) {
    return index < this.length;
  }

  item(index) {
    return this._values[index];
  }
};

exports.init = (impl) => {
  impl.wrapperSeenDuringInit = webidl2js.wrapperForImpl(impl);
};
