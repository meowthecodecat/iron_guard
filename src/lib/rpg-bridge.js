/** Évite les imports circulaires entre WorkoutContext et RPGContext. */

let sessionSavedHandler = null

export function setRpgSessionSavedHandler(fn) {
  sessionSavedHandler = typeof fn === 'function' ? fn : null
}

export function emitRpgSessionSaved(detail) {
  if (sessionSavedHandler) sessionSavedHandler(detail)
}
