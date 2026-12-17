export interface MouseActionModifiers {
  readonly ctrl?: boolean
  readonly shift?: boolean
}

export interface MouseAction {
  readonly button: number
  readonly modifiers: MouseActionModifiers
  readonly command: string
}

const registry: Record<number, readonly MouseAction[]> = Object.create(null)

export const add = (uid: number, mouseActions: readonly MouseAction[]) => {
  registry[uid] = mouseActions
}

const matchesMouseAction = (item: MouseAction, button: number, modifiers: MouseActionModifiers) => {
  return item.button === button && Boolean(item.modifiers.ctrl) === modifiers.ctrl && Boolean(item.modifiers.shift) === modifiers.shift
}

export const get = (uid: number, button: number, modifiers: MouseActionModifiers) => {
  const items = registry[uid]
  for (const item of items) {
    if (matchesMouseAction(item, button, modifiers)) {
      return item.command
    }
  }
  return ''
}
