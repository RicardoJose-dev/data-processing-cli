import os from "os"
import readline from "readline"
import { processCommand } from "./repl.js"

export const location = {
  currentDirectory: os.homedir(),
}

function printCurrentDirectory() {
  console.log(`You're currently in ${location.currentDirectory}\n`)
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

console.log("Welcome to Data Processing CLI!")
printCurrentDirectory()

rl.setPrompt("> ")
rl.prompt()

rl.on("line", async (input) => {
  await processCommand(input, location)
  printCurrentDirectory()
  rl.prompt()
})
