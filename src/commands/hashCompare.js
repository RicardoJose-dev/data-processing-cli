import fs from "fs"
import { pipeline } from "stream/promises"
import { HashCommandHelper } from "../classes/HashCommandHelper.js"
import { GetHashTransform } from "../transforms/index.js"

export async function hashCompare(currentDirectory, args) {
  try {
    const helper = new HashCommandHelper(currentDirectory, args)

    const algorithm = helper.getAlgorithm()
    const inputFilePath = await helper.pathResolver("--input")
    const hashFilePath = await helper.pathResolver("--hash")

    const inputFileDigest = await helper.getHashDigestFromFile(
      inputFilePath,
      algorithm
    )

    const readableStream = fs.createReadStream(hashFilePath)
    const transformStream = new GetHashTransform({}, inputFileDigest)
    await pipeline(readableStream, transformStream)
  } catch {
    console.log("operation failed")
  }
}
