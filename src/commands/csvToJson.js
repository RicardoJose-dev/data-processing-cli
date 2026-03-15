import path from "path"
import fs from "fs"
import { pipeline } from "stream/promises"
import { JSONTransform } from "../transforms/index.js"
import {
  pathResolver,
  checkIfDirExists,
  getInputValue,
  getOutputValue,
} from "../utils/index.js"

export async function csvToJson(currentDirectory, args) {
  try {
    const inputPath = pathResolver(currentDirectory, getInputValue(args))
    const outputPath = pathResolver(currentDirectory, getOutputValue(args))

    await checkIfDirExists(inputPath)
    await checkIfDirExists(path.dirname(outputPath))

    const readableStream = fs.createReadStream(inputPath)
    const writableStream = fs.createWriteStream(outputPath)
    const jsonTransform = new JSONTransform()

    await pipeline(readableStream, jsonTransform, writableStream)
  } catch {
    console.log("Operation failed")
  }
}
