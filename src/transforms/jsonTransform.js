import { Transform } from "stream"

export class JSONTransform extends Transform {
  constructor(options) {
    super(options)
    this._buffer = ""
    this.objectFields = []
  }

  bufferLine(chunk) {
    this._buffer += chunk.toString()
    const lines = this._buffer.split("\n").filter((line) => line.length > 0)
    this._buffer = lines.pop()
    return lines
  }

  generateJSONObject(values) {
    return this.objectFields.reduce((response, field, index) => {
      return {
        ...response,
        [field]: values[index],
      }
    }, {})
  }

  pushJSONObject(jsonObject, addComma = true) {
    this.push("   " + JSON.stringify(jsonObject) + (addComma ? "," : "") + "\n")
  }

  _transform(chunk, _, callback) {
    const lines = this.bufferLine(chunk)

    this.push("[" + "\n")

    for (const line of lines) {
      const values = line.split(",")

      if (this.objectFields.length === 0) {
        this.objectFields = values
        continue
      }

      const jsonObject = this.generateJSONObject(values)
      this.pushJSONObject(jsonObject)
    }

    callback()
  }

  _flush(callback) {
    if (this._buffer) {
      const values = this._buffer.split(",")
      const jsonObject = this.generateJSONObject(values)
      this.pushJSONObject(jsonObject, false)
    }
    this.push("]" + "\n")
    callback()
  }
}
