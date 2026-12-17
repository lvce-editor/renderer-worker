import type { ViewletAction } from '../ViewletAction/ViewletAction.ts'
import * as ActionType from '../ActionType/ActionType.js'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.js'
import * as GetVisibleProblems from '../GetVisibleProblems/GetVisibleProblems.js'
import * as InputSource from '../InputSource/InputSource.js'
import * as MaskIcon from '../MaskIcon/MaskIcon.js'
import * as ProblemStrings from '../ProblemStrings/ProblemStrings.js'
import * as ProblemsViewMode from '../ProblemsViewMode/ProblemsViewMode.js'

interface ProblemsActionsState {
  readonly problems: readonly unknown[]
  readonly collapsedUris: readonly string[]
  readonly focusedIndex: number
  readonly filterValue: string
  readonly width: number
  readonly smallWidthBreakPoint: number
  readonly inputSource: number
  readonly viewMode: number
}

export const getActions = (state: ProblemsActionsState): readonly ViewletAction[] => {
  const visibleCount = GetVisibleProblems.getVisibleProblems(state.problems, state.collapsedUris, state.focusedIndex, state.filterValue).length
  const problemsCount = state.problems.length
  const isSmall = state.width <= state.smallWidthBreakPoint
  const actions: ViewletAction[] = []
  if (!isSmall) {
    actions.push({
      type: ActionType.ProblemsFilter,
      id: 'Filter',
      command: DomEventListenerFunctions.HandleFilterInput,
      badgeText: visibleCount === problemsCount ? '' : ProblemStrings.showingOf(visibleCount, problemsCount),
      placeholder: ProblemStrings.filter(),
      value: state.inputSource === InputSource.Script ? state.filterValue : '',
    })
  }
  if (state.viewMode === ProblemsViewMode.Table) {
    actions.push({
      type: ActionType.Button,
      id: ProblemStrings.viewAsList(),
      command: 'viewAsList',
      icon: MaskIcon.ListTree,
    })
  } else {
    actions.push(
      {
        type: ActionType.Button,
        id: ProblemStrings.collapseAll(),
        command: 'collapseAll',
        icon: MaskIcon.CollapseAll,
      },
      {
        type: ActionType.Button,
        id: ProblemStrings.viewAsTable(),
        command: 'viewAsTable',
        icon: MaskIcon.ListFlat,
      },
    )
  }
  return actions
}
