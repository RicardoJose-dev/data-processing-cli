import fs from "fs"
import { pipeline } from "stream/promises"
import { createHash } from "crypto"
import { pathResolver, checkIfDirExists, getOptionValueFact } from "../utils/index.js"

export class HashCommandHelper {
  constructor(currentDirectory, args) {
    this.SUPPORTED_ALGORITHMS = ["sha256", "md5", "sha512"]
    this.currentDirectory = currentDirectory
    this.args = args
  }

  get readSupportedAlgorithms() {
    return this.SUPPORTED_ALGORITHMS
  }

  get readCurrentDirectory() {
    return this.currentDirectory
  }

  get readArgs() {
    return this.args
  }

  async pathResolver(directory) {
    const getDirOption = getOptionValueFact(directory)
    const dirValue = getDirOption(this.args)
    const resolvedDir = pathResolver(this.currentDirectory, dirValue)
    await checkIfDirExists(resolvedDir)
    return resolvedDir
  }

  getAlgorithm() {
    const getAlgorithmValue = getOptionValueFact("--algorithm", false)
    const algorithmValue = getAlgorithmValue(this.args) ?? "sha256"

    if (!this.SUPPORTED_ALGORITHMS.includes(algorithmValue)) {
      throw new Error("Unsupported algorithm option")
    }

    return algorithmValue
  }

  async getHashDigestFromFile(inputPath, algorithm) {
    const readableStream = fs.createReadStream(inputPath)
    const hash = createHash(algorithm)

    await pipeline(readableStream, hash)
    return hash.digest("hex")
  }
}
