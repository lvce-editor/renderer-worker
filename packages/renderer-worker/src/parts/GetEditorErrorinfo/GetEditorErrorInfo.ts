import type { EditorErrorInfo } from '../EditorErrorInfo/EditorErrorInfo.ts'
import * as EditorErrorType from '../EditorErrorType/EditorErrorType.ts'
import * as ErrorCodes from '../ErrorCodes/ErrorCodes.js'

const isFileNotFoundError = (error: unknown) => {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === ErrorCodes.ENOENT
}

export const getEditorErrorInfo = (error: unknown): EditorErrorInfo => {
  if (isFileNotFoundError(error)) {
    return {
      type: EditorErrorType.Error,
      message: 'The editor could not be opened because the file was not found',
      actions: [
        {
          name: 'Create File',
        },
      ],
    }
  }
  return {
    type: EditorErrorType.Error,
    message: `${error}`,
    actions: [],
  }
}
