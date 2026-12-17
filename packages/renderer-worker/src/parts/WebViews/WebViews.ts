interface State {
  webViews: readonly unknown[]
}

const state: State = {
  webViews: [],
}

export const add = (webView: unknown) => {
  state.webViews = [...state.webViews, webView]
}

export const addMany = (webViews: unknown[]) => {
  state.webViews = [...state.webViews, ...webViews]
}

export const get = () => {
  return state.webViews
}
