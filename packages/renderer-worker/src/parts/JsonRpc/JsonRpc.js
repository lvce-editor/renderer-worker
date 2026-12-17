// eslint-disable-next-line rpc/no-low-level-rpc-packages -- this module is the renderer worker's own JSON-RPC layer that the rest of the worker builds on
export { invoke, invokeAndTransfer, resolve, send } from '@lvce-editor/json-rpc'
