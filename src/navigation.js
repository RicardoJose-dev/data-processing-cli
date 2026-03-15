import path from "path"
import { readdir } from "node:fs/promises"
import { pathResolver, checkIfDirExists } from "./utils/index.js"

export function up(location) {
  const { currentDirectory } = location
  location.currentDirectory = path.dirname(currentDirectory)
}

export async function cd(location, args) {
  const [pathToDirectory] = args
  try {
    const updatedDirectory = pathResolver(
      location.currentDirectory,
      pathToDirectory
    )
    await checkIfDirExists(updatedDirectory)
    location.currentDirectory = updatedDirectory
  } catch (error) {
    console.log("Operation failed")
  }
}

const sortByName = (fileA, fileB) => {
  if (fileA.name > fileB.name) return 1
  if (fileA.name < fileB.name) return -1
  return 0
}

const sortByType = (fileA, fileB) => {
  if (fileA.isDirectory() && !fileB.isDirectory()) return -1
  if (!fileA.isDirectory() && fileB.isDirectory()) return 1
  return 0
}

export async function ls(dirPath) {
  const files = await readdir(dirPath, {
    withFileTypes: true,
  })

  files.sort(sortByName)
  files.sort(sortByType)

  for (const file of files) {
    if (file.isDirectory()) {
      console.log(`${file.name} [folder]`)
      continue
    }

    console.log(`${file.name} [file]`)
  }
}
