module.exports = {
  default: {
    require: [
      "steps/**/*.ts",
      "support/**/*.ts"
    ],
    requireModule: ["ts-node/register"],
    format: ["progress"],
    paths: ["features/**/*.feature"]
  }
};