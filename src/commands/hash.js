import path from "path"
import { writeFile } from "fs/promises"
import { HashCommandHelper } from "../classes/HashCommandHelper.js"
import { hasFlag } from "../utils/index.js"

export async function hash(currentDirectory, args) {
  try {
    const helper = new HashCommandHelper(currentDirectory, args)
    const algorithm = helper.getAlgorithm()
    const filePath = await helper.pathResolver("--input")
    const digest = await helper.getHashDigestFromFile(filePath, algorithm)
    const result = `${algorithm}: ${digest}`

    const save = hasFlag("--save", args)

    if (save) {
      await writeFile(
        path.join(
          path.dirname(filePath),
          `${path.basename(filePath)}.${algorithm}`
        ),
        result
      )
      return
    }

    console.log(result)
  } catch {
    console.log("Operation failed")
  }
}
