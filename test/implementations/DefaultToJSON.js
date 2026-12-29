"use strict";

exports.implementation = class DefaultToJSONImpl {
  x = 1;
  enabled = true;
  label = null;
  payload = { value: "payload" };
  nested = null;
  choice = "choice";
  names = Object.freeze(["one", "two"]);
  ignored = "not serialized";
  promise = Promise.resolve("not serialized");
  handler = () => {};
  nonJSONUnion = "not serialized";
  workerOnly = 2;
};
