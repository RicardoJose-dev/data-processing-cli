import { Transform } from "stream"

export class CountTransform extends Transform {
  constructor(options) {
    super(options)
    this._buffer = ""
    this.lines = 0
    this.words = 0
    this.characters = 0
  }

  calculateTotalFact(mapFn) {
    return function (lines) {
      return lines
        .filter((line) => line.length > 0)
        .map(mapFn)
        .reduce((total, number) => total + number, 0)
    }
  }

  calculateLineWords(lines) {
    const calculateTotal = this.calculateTotalFact(
      (line) => line.split(" ").length
    )
    return calculateTotal(lines)
  }

  calculateLineCharacters(lines) {
    const calculateTotal = this.calculateTotalFact((line) => line.length)
    return calculateTotal(lines)
  }

  _transform(chunk, _, callback) {
    this._buffer += chunk.toString()
    const lines = this._buffer.split("\n")
    this._buffer = lines.pop()
    this.lines += lines.length
    this.words += this.calculateLineWords(lines)
    this.characters += this.calculateLineCharacters(lines)
    callback()
  }

  _flush(callback) {
    if (this._buffer) {
      this.lines += 1
      this.words += this.calculateLineWords([this._buffer])
      this.characters += this.calculateLineCharacters([this._buffer])
    }
    console.log(`Lines: ${this.lines}`)
    console.log(`Words: ${this.words}`)
    console.log(`Characters: ${this.characters}`)
    callback()
  }
}
