import config from "config";

globalThis.config = config;

/** @type {string} */
const name = "module";

export default {
  cwd: process.cwd(),
  name
};
