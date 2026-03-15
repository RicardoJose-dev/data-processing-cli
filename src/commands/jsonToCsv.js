import path from "path"
import fs from "fs"
import { pipeline } from "stream/promises"
import { PrepareTransform, CsvTransform } from "../transforms/index.js"
import {
  pathResolver,
  checkIfDirExists,
  getInputValue,
  getOutputValue,
} from "../utils/index.js"

export async function jsonToCsv(currentDirectory, args) {
  try {
    const inputPath = pathResolver(currentDirectory, getInputValue(args))
    const outputPath = pathResolver(currentDirectory, getOutputValue(args))

    await checkIfDirExists(inputPath)
    await checkIfDirExists(path.dirname(outputPath))

    const readableStream = fs.createReadStream(inputPath)
    const writableStream = fs.createWriteStream(outputPath)
    const prepareTransform = new PrepareTransform()
    const csvTransform = new CsvTransform()

    await pipeline(
      readableStream,
      prepareTransform,
      csvTransform,
      writableStream
    )
  } catch {
    console.log("Operation failed")
  }
}
