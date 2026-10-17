import config from "config";

config.init();

/** @type {string} */
const name = "module";

export default {
  cwd: process.cwd(),
  name
};
