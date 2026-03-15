import { Transform } from "stream"

export class PrepareTransform extends Transform {
  constructor(options) {
    super(options)
  }

  _transform(chunk, _, callback) {
    this.push(
      chunk
        .toString()
        .replace(/[\[\]]/g, "")
        .replace(/\n/g, "")
    )
    callback()
  }
}
