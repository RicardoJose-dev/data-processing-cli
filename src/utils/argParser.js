export function hasFlag(flag, args) {
  return args.indexOf(flag) !== -1
}

export function getOptionValueFact(optionName, mandatory = true) {
  return function (args) {
    const optionPosition = args.indexOf(optionName)

    if (optionPosition === -1) {
      if (mandatory) {
        throw new Error("parameter missing")
      } else {
        return undefined
      }
    }

    const optionValue = args[optionPosition + 1]

    if (optionValue === undefined && mandatory) {
      throw new Error("value missing")
    }

    return optionValue
  }
}

export const getInputValue = getOptionValueFact("--input")

export const getOutputValue = getOptionValueFact("--output")
