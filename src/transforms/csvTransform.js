import { Transform } from "stream"

export class CsvTransform extends Transform {
  constructor(options) {
    super(options)
    this._buffer = ""
    this.writeHeader = true
  }

  bufferLines(chunk) {
    this._buffer += chunk.toString()
    const lines = this._buffer.split("},").filter((line) => line.length > 0)
    this._buffer = lines.pop()
    return lines
  }

  prepareLine(line) {
    return `${line.trim()}}`
  }

  _transform(chunk, _, callback) {
    const lines = this.bufferLines(chunk)

    for (const line of lines) {
      const object = JSON.parse(this.prepareLine(line))
      if (this.writeHeader) {
        this.push(Object.keys(object).join(","))
        this.push("\n")
        this.writeHeader = false
      }
      this.push(Object.values(object).join(","))
      this.push("\n")
    }

    callback()
  }

  _flush(callback) {
    if (this._buffer) {
      const object = JSON.parse(this._buffer)
      this.push(Object.values(object).join(","))
    }
    callback()
  }
}
