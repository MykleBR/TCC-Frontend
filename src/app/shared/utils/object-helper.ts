export class ObjectHelper {
  static cloneWithProperties(object: unknown, attributes: Array<string>) {
    return attributes.reduce((acc, key) => Object.assign(acc, { [key]: object[key] }), {})
  }
}
