import fs from "fs"
import { pipeline } from "stream/promises"
import { CountTransform } from "../transforms/index.js"
import { pathResolver, checkIfDirExists, getInputValue } from "../utils/index.js"

export async function count(location, args) {
  try {
    const inputValue = getInputValue(args)
    const inputPath = pathResolver(location.currentDirectory, inputValue)

    await checkIfDirExists(inputPath)

    const readableStream = fs.createReadStream(inputPath)
    const countTransform = new CountTransform()

    await pipeline(readableStream, countTransform)
  } catch {
    console.log("Operation failed")
  }
}
