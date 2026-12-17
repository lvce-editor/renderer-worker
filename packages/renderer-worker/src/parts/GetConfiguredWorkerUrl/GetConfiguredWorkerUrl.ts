import * as IsProduction from '../IsProduction/IsProduction.js'
import * as Preferences from '../Preferences/Preferences.js'

export const getConfiguredWorkerUrl = (preferenceKey: string, fallback: string) => {
  let configuredWorkerUrl = Preferences.get(preferenceKey) || ''
  if (configuredWorkerUrl) {
    configuredWorkerUrl = '/remote' + configuredWorkerUrl
  }
  configuredWorkerUrl = configuredWorkerUrl || fallback
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- isProduction is false in source and replaced with true in production bundles
  if (IsProduction.isProduction) {
    configuredWorkerUrl = fallback
  }
  return configuredWorkerUrl
}
