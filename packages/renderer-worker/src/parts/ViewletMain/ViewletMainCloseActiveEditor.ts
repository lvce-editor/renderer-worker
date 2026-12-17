import type { MainState } from './ViewletMainTypes.ts'
import { closeEditor } from './ViewletMainCloseEditor.ts'

export const closeActiveEditor = (state: MainState) => {
  const { groups, activeGroupIndex } = state
  if (activeGroupIndex === -1) {
    return state
  }
  const { activeIndex } = groups[activeGroupIndex]
  return closeEditor(state, activeIndex)
}

export const closeFocusedTab = closeActiveEditor
