import type { EditorGroup } from '../EditorGroup/EditorGroup.ts'

export interface MainState {
  readonly uid: number
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
  readonly tabHeight: number
  readonly activeGroupIndex: number
  readonly groups: readonly EditorGroup[]
  readonly focusedIndex: number
}

export interface MainStateResult {
  readonly newState: MainState
  readonly commands: unknown[]
}
