export interface SearchState {
  readonly uid: number
  readonly commands: readonly unknown[]
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
  readonly actionsDom: readonly unknown[]
}
