// eslint-disable-next-line rpc/no-low-level-rpc-packages -- the renderer worker selects its own IPC transport here; it does not use @lvce-editor/rpc clients
import { IpcChildWithModuleWorker } from '@lvce-editor/ipc'
import * as IpcChildType from '../IpcChildType/IpcChildType.js'

export const getModule = (method) => {
  switch (method) {
    case IpcChildType.ModuleWorker:
      return IpcChildWithModuleWorker
    default:
      throw new Error('unexpected ipc type')
  }
}
