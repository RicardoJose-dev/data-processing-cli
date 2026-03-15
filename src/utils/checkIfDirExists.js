import fs from "fs/promises"

export async function checkIfDirExists(directory) {
  await fs.access(directory)
}
