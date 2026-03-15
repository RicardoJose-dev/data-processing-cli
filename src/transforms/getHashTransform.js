import { Transform } from "stream"

export class GetHashTransform extends Transform {
  constructor(options, hash) {
    super(options)
    this._buffer = ""
    this.hash = hash
  }

  _transform(chunk, _, callback) {
    this._buffer += chunk.toString()
    const lines = this._buffer
      .split(":")
      .filter((line) => line.length > 0)
      .map((line) => line.trim())
    this._buffer = lines.pop()
    callback()
  }

  _flush(callback) {
    if (this._buffer === this.hash) {
      console.log("OK")
    } else {
      console.log("MISMATCH")
    }
    callback()
  }
}
