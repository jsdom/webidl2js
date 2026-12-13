"use strict";

const internals = require("./webidl2js-internals.js");

exports.wrapperForImpl = internals.wrapperForImpl;
exports.tryWrapperForImpl = internals.tryWrapperForImpl;
exports.implForWrapper = internals.implForWrapper;
exports.tryImplForWrapper = internals.tryImplForWrapper;

exports.safePromiseResolve = internals.safePromiseResolve;

exports.supportsPropertyIndex = internals.supportsPropertyIndex;
exports.supportedPropertyIndices = internals.supportedPropertyIndices;
exports.indexedGet = internals.indexedGet;
exports.indexedSetNew = internals.indexedSetNew;
exports.indexedSetExisting = internals.indexedSetExisting;

exports.supportsPropertyName = internals.supportsPropertyName;
exports.supportedPropertyNames = internals.supportedPropertyNames;
exports.namedGet = internals.namedGet;
exports.namedSetNew = internals.namedSetNew;
exports.namedSetExisting = internals.namedSetExisting;
exports.namedDelete = internals.namedDelete;

exports.asyncIteratorInit = internals.asyncIteratorInit;
exports.asyncIteratorNext = internals.asyncIteratorNext;
exports.asyncIteratorReturn = internals.asyncIteratorReturn;
exports.asyncIteratorEOI = internals.asyncIteratorEOI;

exports.observableArraySet = internals.observableArraySet;
exports.observableArrayDelete = internals.observableArrayDelete;
