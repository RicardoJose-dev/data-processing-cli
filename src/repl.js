import { up, cd, ls } from "./navigation.js"
import {
  csvToJson,
  jsonToCsv,
  count,
  hash,
  hashCompare,
  encrypt,
} from "./commands/index.js"

function getUserCommand(input) {
  return input.trim().split(" ")
}

export function processCommand(userCommand, location) {
  const [command, ...args] = getUserCommand(userCommand)
  switch (command) {
    case "up":
      return up(location)
    case "cd":
      return cd(location, args)
    case "ls":
      return ls(location.currentDirectory)
    case "csv-to-json":
      return csvToJson(location.currentDirectory, args)
    case "json-to-csv":
      return jsonToCsv(location.currentDirectory, args)
    case "count":
      return count(location, args)
    case "hash":
      return hash(location.currentDirectory, args)
    case "hash-compare":
      return hashCompare(location.currentDirectory, args)
    case "encrypt":
      return encrypt(location.currentDirectory, args)
    case "decrypt":
      console.log("Not implemented")
      return
    case "log-stats":
      console.log("Not implemented")
      return
    case ".exit":
      return process.exit(0)
    default:
      console.log("Unrecognized command")
      break
  }
}
