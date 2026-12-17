// eslint-disable-next-line @typescript-eslint/ban-ts-comment -- this module reads MainState/EditorGroup fields (x, y, tabHeight, uid, optional focusedIndex) that the TS types do not declare yet
// @ts-nocheck
import type { EditorGroupEditor } from '../EditorGroup/EditorGroup.ts'
import type { MainState, MainStateResult } from './ViewletMainTypes.ts'
import * as Viewlet from '../Viewlet/Viewlet.js'
import * as ViewletManager from '../ViewletManager/ViewletManager.js'
import * as ViewletMap from '../ViewletMap/ViewletMap.js'
import * as ViewletModule from '../ViewletModule/ViewletModule.js'

export const closeTabsRight = async (state: MainState): Promise<MainStateResult> => {
  const { groups, activeGroupIndex } = state
  if (activeGroupIndex === -1) {
    return {
      newState: state,
      commands: [],
    }
  }
  const group = groups[activeGroupIndex]
  const { editors, activeIndex, focusedIndex } = group
  const commands = []
  const newEditors = editors.slice(0, focusedIndex + 1)
  if (focusedIndex >= activeIndex) {
    // view is kept the same, only tabs are closed
  } else {
    // view needs to be switched to focused index
    const previousEditor = editors[activeIndex] as EditorGroupEditor | undefined
    let disposeCommands = []
    if (previousEditor) {
      const previousUid = previousEditor.uid
      disposeCommands = Viewlet.disposeFunctional(previousUid)
    }
    commands.push(...disposeCommands)
    const newActiveEditor = newEditors[focusedIndex]
    const x = state.x
    const y = state.y + state.tabHeight
    const width = state.width
    const contentHeight = state.height - state.tabHeight
    const uri = newActiveEditor.uri
    const moduleId = await ViewletMap.getModuleId(uri)
    const uid = newActiveEditor.uid
    const instance = ViewletManager.create(ViewletModule.load, moduleId, state.uid, uri, x, y, width, contentHeight)
    // @ts-expect-error file is @ts-nocheck; kept for when type checking is re-enabled
    instance.show = false
    instance.setBounds = false
    instance.uid = uid
    const focus = true
    // @ts-expect-error file is @ts-nocheck; kept for when type checking is re-enabled
    const instanceCommands = await ViewletManager.load(instance, focus, false, {})
    commands.push(...instanceCommands)
    commands.push(['Viewlet.setBounds', uid, x, state.tabHeight, width, contentHeight])
    commands.push(['Viewlet.append', state.uid, uid])
  }
  const newGroups = [
    ...groups.slice(0, activeGroupIndex),
    {
      ...group,
      editors: newEditors,
      activeIndex: focusedIndex,
    },
    ...groups.slice(activeGroupIndex + 1),
  ]
  return {
    newState: {
      ...state,
      groups: newGroups,
    },
    commands,
  }
}
