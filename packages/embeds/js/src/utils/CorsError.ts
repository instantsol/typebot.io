export class CorsError extends Error {
  constructor(origin: string) {
    super('Este bot só pode ser executado em ' + origin)
  }
}
