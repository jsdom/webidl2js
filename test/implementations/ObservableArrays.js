"use strict";

const webidl2js = require("../output/webidl2js-api.js");

exports.implementation = class ObservableArraysImpl {
  constructor() {
    this.names = [];
    this.readonlyNames = [];
    this.employees = [];
    this.callbacks = [];
    this.groups = [];
    this.numbers = [];
    this.events = [];
  }

  [webidl2js.observableArraySet("names")](value, index) {
    this.events.push(["set", value, index, [...this.names]]);
    this.onSet?.(value, index);
  }

  [webidl2js.observableArrayDelete("names")](value, index) {
    this.events.push(["delete", value, index, [...this.names]]);
    this.onDelete?.(value, index);
  }

  [webidl2js.observableArraySet("employees")](value, index) {
    this.events.push(["employee set", value, index]);
  }

  [webidl2js.observableArrayDelete("employees")](value, index) {
    this.events.push(["employee delete", value, index]);
  }
};
