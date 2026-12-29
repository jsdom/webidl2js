"use strict";

exports.implementation = class BrandCheckSiblingImpl {
  value = "sibling";

  parentMethod() {
    return `parent:${this.value}`;
  }

  siblingMethod() {
    return `sibling:${this.value}`;
  }
};
