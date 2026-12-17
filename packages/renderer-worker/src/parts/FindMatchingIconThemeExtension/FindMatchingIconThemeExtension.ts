interface IconThemeContribution {
  readonly id: string
}

interface ExtensionWithIconThemes {
  readonly iconThemes?: readonly IconThemeContribution[]
  readonly path?: string
}

export const findMatchingIconThemeExtension = (extensions: readonly (ExtensionWithIconThemes | null | undefined)[], iconThemeId: string) => {
  for (const extension of extensions) {
    if (extension && extension.iconThemes) {
      for (const iconTheme of extension.iconThemes) {
        if (iconTheme.id === iconThemeId) {
          return {
            ...iconTheme,
            extensionPath: extension.path,
          }
        }
      }
    }
  }
  return undefined
}
