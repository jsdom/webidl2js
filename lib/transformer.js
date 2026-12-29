"use strict";

const path = require("node:path");

const fs = require("node:fs/promises");
const webidl = require("webidl2");
const { format } = require("oxfmt");

const Context = require("./context.js");
const Types = require("./types.js");
const Typedef = require("./constructs/typedef.js");
const Interface = require("./constructs/interface.js");
const Namespace = require("./constructs/namespace.js");
const InterfaceMixin = require("./constructs/interface-mixin.js");
const CallbackInterface = require("./constructs/callback-interface.js");
const CallbackFunction = require("./constructs/callback-function.js");
const Dictionary = require("./constructs/dictionary.js");
const Enumeration = require("./constructs/enumeration.js");

class Transformer {
  constructor(opts = {}) {
    this.ctx = new Context({
      implSuffix: opts.implSuffix,
      processCEReactions: opts.processCEReactions,
      processHTMLConstructor: opts.processHTMLConstructor,
      processReflect: opts.processReflect,
      options: {
        suppressErrors: Boolean(opts.suppressErrors),
      },
    });

    this.sources = []; // Absolute paths to the IDL and Impl directories.
  }

  addSource(idl, impl) {
    if (typeof idl !== "string") {
      throw new TypeError("idl path has to be a string");
    }
    if (typeof impl !== "string") {
      throw new TypeError("impl path has to be a string");
    }
    this.sources.push({ idlPath: path.resolve(idl), impl: path.resolve(impl) });
    return this;
  }

  async _collectSources() {
    const stats = await Promise.all(this.sources.map((src) => fs.stat(src.idlPath)));
    const dirContents = await Promise.all(
      stats.map((stat, i) => {
        return stat.isDirectory() ? fs.readdir(this.sources[i].idlPath) : null;
      }),
    );

    const files = [];
    for (let i = 0; i < stats.length; ++i) {
      if (dirContents[i]) {
        for (const file of dirContents[i]) {
          if (file.endsWith(".webidl")) {
            files.push({
              idlPath: path.join(this.sources[i].idlPath, file),
              impl: this.sources[i].impl,
            });
          }
        }
      } else {
        files.push({
          idlPath: this.sources[i].idlPath,
          impl: this.sources[i].impl,
        });
      }
    }
    return files;
  }

  async _readFiles(files) {
    const zipped = [];
    const fileContents = await Promise.all(
      files.map((f) => fs.readFile(f.idlPath, { encoding: "utf-8" })),
    );
    for (let i = 0; i < files.length; ++i) {
      zipped.push({
        idlContent: fileContents[i],
        impl: files[i].impl,
      });
    }
    return zipped;
  }

  _parse(outputDir, contents) {
    const parsed = contents.map((content) => ({
      idl: webidl.parse(content.idlContent),
      impl: content.impl,
    }));

    this.ctx.initialize();
    const {
      interfaces,
      namespaces,
      interfaceMixins,
      callbackInterfaces,
      callbackFunctions,
      dictionaries,
      enumerations,
      typedefs,
    } = this.ctx;

    // first we're gathering all full definitions and ignore partial ones
    for (const file of parsed) {
      for (const instruction of file.idl) {
        let obj;
        switch (instruction.type) {
          case "interface": {
            if (instruction.partial) {
              break;
            }

            obj = new Interface(this.ctx, instruction, {
              implDir: file.impl,
            });
            interfaces.set(obj.name, obj);
            break;
          }
          case "namespace": {
            if (instruction.partial) {
              break;
            }

            obj = new Namespace(this.ctx, instruction, {
              implDir: file.impl,
            });
            namespaces.set(obj.name, obj);
            break;
          }
          case "interface mixin": {
            if (instruction.partial) {
              break;
            }

            obj = new InterfaceMixin(this.ctx, instruction);
            interfaceMixins.set(obj.name, obj);
            break;
          }
          case "callback interface": {
            obj = new CallbackInterface(this.ctx, instruction);
            callbackInterfaces.set(obj.name, obj);
            break;
          }
          case "callback": {
            obj = new CallbackFunction(this.ctx, instruction);
            callbackFunctions.set(obj.name, obj);
            break;
          }
          case "includes": {
            break; // handled later
          }
          case "dictionary": {
            if (instruction.partial) {
              break;
            }

            obj = new Dictionary(this.ctx, instruction);
            dictionaries.set(obj.name, obj);
            break;
          }
          case "enum": {
            obj = new Enumeration(this.ctx, instruction);
            enumerations.set(obj.name, obj);
            break;
          }
          case "typedef": {
            obj = new Typedef(this.ctx, instruction);
            typedefs.set(obj.name, obj);
            break;
          }
          default: {
            if (!this.ctx.options.suppressErrors) {
              throw new Error(`Can't convert type '${instruction.type}'`);
            }
          }
        }
      }
    }

    // second we add all partial members and handle includes
    for (const file of parsed) {
      for (const instruction of file.idl) {
        let oldMembers, extAttrs;
        switch (instruction.type) {
          case "interface": {
            if (!instruction.partial) {
              break;
            }

            if (this.ctx.options.suppressErrors && !interfaces.has(instruction.name)) {
              break;
            }
            oldMembers = interfaces.get(instruction.name).idl.members;
            oldMembers.push(...instruction.members);
            extAttrs = interfaces.get(instruction.name).idl.extAttrs;
            extAttrs.push(...instruction.extAttrs);
            break;
          }
          case "namespace": {
            if (!instruction.partial) {
              break;
            }

            if (this.ctx.options.suppressErrors && !namespaces.has(instruction.name)) {
              break;
            }
            oldMembers = namespaces.get(instruction.name).idl.members;
            oldMembers.push(...instruction.members);
            extAttrs = namespaces.get(instruction.name).idl.extAttrs;
            extAttrs.push(...instruction.extAttrs);
            break;
          }
          case "interface mixin": {
            if (!instruction.partial) {
              break;
            }

            if (this.ctx.options.suppressErrors && !interfaceMixins.has(instruction.name)) {
              break;
            }
            oldMembers = interfaceMixins.get(instruction.name).idl.members;
            oldMembers.push(...instruction.members);
            extAttrs = interfaceMixins.get(instruction.name).idl.extAttrs;
            extAttrs.push(...instruction.extAttrs);
            break;
          }
          case "dictionary": {
            if (!instruction.partial) {
              break;
            }
            if (this.ctx.options.suppressErrors && !dictionaries.has(instruction.name)) {
              break;
            }
            oldMembers = dictionaries.get(instruction.name).idl.members;
            oldMembers.push(...instruction.members);
            extAttrs = dictionaries.get(instruction.name).idl.extAttrs;
            extAttrs.push(...instruction.extAttrs);
            break;
          }
          case "includes": {
            if (this.ctx.options.suppressErrors && !interfaces.has(instruction.target)) {
              break;
            }
            interfaces.get(instruction.target).includes(instruction.includes);
            break;
          }
        }
      }
    }
  }

  _validateObservableArrays() {
    const validate = (node, definitionType) => {
      if (Array.isArray(node.idlType)) {
        for (const type of node.idlType) {
          Types.validateObservableArrayType(this.ctx, type);
        }
      } else if (node.idlType) {
        const allowed =
          node.type === "typedef" ||
          (node.type === "attribute" &&
            node.special !== "static" &&
            (definitionType === "interface" || definitionType === "interface mixin"));
        Types.validateObservableArrayType(this.ctx, node.idlType, allowed);
      }
      for (const member of node.members || node.arguments || []) {
        validate(member, definitionType);
      }
    };
    for (const collection of [
      this.ctx.interfaces,
      this.ctx.interfaceMixins,
      this.ctx.namespaces,
      this.ctx.dictionaries,
      this.ctx.callbackFunctions,
      this.ctx.callbackInterfaces,
    ]) {
      for (const definition of collection.values()) {
        validate(definition.idl, definition.type);
      }
    }
  }

  async _writeFiles(outputDir) {
    const {
      interfaces,
      namespaces,
      callbackInterfaces,
      callbackFunctions,
      builtinCallbackFunctions,
      dictionaries,
      enumerations,
    } = this.ctx;

    const callbacksAndDictionaries = [
      ...callbackInterfaces.values(),
      ...callbackFunctions.values().filter((obj) => builtinCallbackFunctions.get(obj.name) !== obj),
      ...dictionaries.values(),
    ];
    const definitions = [
      ...interfaces.values(),
      ...namespaces.values(),
      ...callbacksAndDictionaries,
    ];

    const runtimeFiles = ["webidl2js-api.js", "webidl2js-internals.js"];
    for (const { name } of [...definitions, ...enumerations.values()]) {
      if (runtimeFiles.includes(`${name}.js`.toLowerCase())) {
        throw new Error(
          `Cannot generate ${name}.js because the filename is reserved by webidl2js.`,
        );
      }
    }

    await Promise.all(
      runtimeFiles.map((file) =>
        fs.copyFile(path.join(__dirname, "output", file), path.join(outputDir, file)),
      ),
    );

    await Promise.all(
      interfaces.values().map(async (obj) => {
        let source = obj.toString();

        let implFile = path.relative(
          outputDir,
          path.resolve(obj.opts.implDir, obj.name + this.ctx.implSuffix),
        );
        implFile = implFile.replaceAll("\\", "/"); // fix windows file paths
        if (implFile[0] !== ".") {
          implFile = `./${implFile}`;
        }

        source = `
        "use strict";

        const $conversions = require("webidl-conversions");
        const $webidl2js = require("./webidl2js-internals.js");
        ${source}
        const Impl = require("${implFile}.js");
      `;

        source = await this._prettify(source);

        await fs.writeFile(path.join(outputDir, `${obj.name}.js`), source);
      }),
    );

    await Promise.all(
      namespaces.values().map(async (obj) => {
        let source = obj.toString();

        let implFile = path.relative(
          outputDir,
          path.resolve(obj.opts.implDir, obj.name + this.ctx.implSuffix),
        );
        implFile = implFile.replaceAll("\\", "/"); // fix windows file paths
        if (implFile[0] !== ".") {
          implFile = `./${implFile}`;
        }

        source = `
        "use strict";

        const $conversions = require("webidl-conversions");
        const $webidl2js = require("./webidl2js-internals.js");
        ${source}
        const Impl = require("${implFile}.js");
      `;

        source = await this._prettify(source);

        await fs.writeFile(path.join(outputDir, `${obj.name}.js`), source);
      }),
    );

    const writeCallbackOrDictionary = async (obj) => {
      let source = obj.toString();

      source = `
        "use strict";

        const $conversions = require("webidl-conversions");
        const $webidl2js = require("./webidl2js-internals.js");
        ${source}
      `;

      source = await this._prettify(source);

      await fs.writeFile(path.join(outputDir, `${obj.name}.js`), source);
    };

    await Promise.all(callbacksAndDictionaries.map(writeCallbackOrDictionary));

    // Generate built-in callbacks only after all other definitions have collected their imports.
    await Promise.all(
      builtinCallbackFunctions
        .values()
        .filter(
          (obj) =>
            callbackFunctions.get(obj.name) === obj &&
            definitions.some((definition) => definition.requires.has(obj.name)),
        )
        .map(writeCallbackOrDictionary),
    );

    await Promise.all(
      enumerations.values().map(async (obj) => {
        const source = await this._prettify(`
        "use strict";

        ${obj.toString()}
      `);
        await fs.writeFile(path.join(outputDir, `${obj.name}.js`), source);
      }),
    );
  }

  async _prettify(source) {
    const { code } = await format("output.js", source);
    return code;
  }

  async generate(outputDir) {
    const sources = await this._collectSources();
    const contents = await this._readFiles(sources);
    this._parse(outputDir, contents);
    this._validateObservableArrays();
    await this._writeFiles(outputDir);
  }
}

module.exports = Transformer;
