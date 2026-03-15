import fs from "fs"
import path from "path"
import { pipeline } from "stream/promises"
import { randomBytes, pbkdf2Sync, createCipheriv } from "crypto"
import {
  pathResolver,
  checkIfDirExists,
  getOptionValueFact,
  getInputValue,
  getOutputValue,
} from "../utils/index.js"

export async function encrypt(currentDirectory, args) {
  try {
    const inputPath = pathResolver(currentDirectory, getInputValue(args))
    const outputPath = pathResolver(currentDirectory, getOutputValue(args))

    await checkIfDirExists(inputPath)
    await checkIfDirExists(path.dirname(outputPath))

    const getPassword = getOptionValueFact("--password")
    const password = getPassword(args)

    const salt = randomBytes(16)
    const iv = randomBytes(12)

    const key = pbkdf2Sync(password, salt, 100000, 32, "sha256")
    const cipher = createCipheriv("aes-256-gcm", key, iv)

    const readableStream = fs.createReadStream(inputPath)
    const writableStream = fs.createWriteStream(outputPath)

    writableStream.write(salt)
    writableStream.write(iv)

    await pipeline(readableStream, cipher, writableStream)

    const authTag = cipher.getAuthTag()
    writableStream.write(authTag)
  } catch {
    console.log("Operation failed")
  }
}
