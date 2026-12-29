// Copied from https://github.com/solidjs-community/solid-primitives/blob/main/packages/storage/src/types.ts
// Simplified version

/* eslint-disable @typescript-eslint/no-explicit-any */
import { defaultSettings } from '@typebot.io/schemas/features/typebot/settings/constants'
import type { Setter, Signal } from 'solid-js'
import { createSignal, untrack } from 'solid-js'
import { reconcile } from 'solid-js/store'
import { reportError } from './reportError'

type Params = {
  key: string
  storage: 'local' | 'session' | undefined
  onRecovered?: () => void
  // A saved value that fails it is discarded instead of crashing the chat
  isValid?: (value: unknown) => boolean
}

export function persist<T>(
  signal: Signal<T>,
  params: Params
): [...Signal<T>, () => boolean, Setter<boolean>] {
  const [isRecovered, setIsRecovered] = createSignal(false)
  if (!params.storage) return [...signal, isRecovered, setIsRecovered]

  const storage = getStorageIfAvailable(params.storage)
  if (!storage) return [...signal, isRecovered, setIsRecovered]

  const serialize: (data: T) => string = JSON.stringify.bind(JSON)
  const deserialize: (data: string) => T = JSON.parse.bind(JSON)
  const save = (value: string) => {
    try {
      storage.setItem(params.key, value)
    } catch (error) {
      // Most likely the storage quota: the chat still works without it
      reportError('storage', error)
    }
  }
  const init = storage.getItem(params.key)
  const set =
    typeof signal[0] === 'function'
      ? (data: T) => (signal[1] as any)(() => data)
      : (data: T) => (signal[1] as any)(reconcile(data))

  if (init) {
    try {
      const data = deserialize(init)
      if (params.isValid && !params.isValid(data))
        throw new Error('Saved chat has an unexpected shape')
      set(data)
      setIsRecovered(true)
      params.onRecovered?.()
    } catch (error) {
      reportError('storage', error)
      try {
        storage.removeItem(params.key)
      } catch {
        /* empty */
      }
    }
  }

  return [
    signal[0],
    typeof signal[0] === 'function'
      ? (value?: T | ((prev: T) => T)) => {
          setIsRecovered(false)
          const output = (signal[1] as Setter<T>)(value as any)

          if (value) save(serialize(output))
          else storage.removeItem(params.key)
          return output
        }
      : (...args: any[]) => {
          setIsRecovered(false)
          ;(signal[1] as any)(...args)
          const value = serialize(untrack(() => signal[0] as any))
          save(value)
        },
    isRecovered,
    setIsRecovered,
  ] as [...typeof signal, typeof isRecovered, typeof setIsRecovered]
}

// Accessing the storage throws when the browser blocks it for this site
const getStorageIfAvailable = (storage: Params['storage']) => {
  try {
    return parseRememberUserStorage(storage)
  } catch {
    return undefined
  }
}

const parseRememberUserStorage = (
  storage: 'local' | 'session' | undefined
): typeof localStorage | typeof sessionStorage =>
  (storage ?? defaultSettings.general.rememberUser.storage) === 'session'
    ? sessionStorage
    : localStorage
