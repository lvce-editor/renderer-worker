export interface EditorGroupEditor {
  readonly uid: number
  readonly uri?: string
}

export interface EditorGroup {
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
  readonly editors: readonly EditorGroupEditor[]
  readonly tabsUid: number
  readonly activeIndex: number
  readonly focusedIndex?: number
}
