import path from "path"

export function pathResolver(basePath, relativePath) {
  return path.resolve(basePath, relativePath)
}
