import { StartChatResponse } from '@typebot.io/schemas'

export const setPaymentInProgressInStorage = (
  state: Pick<StartChatResponse, 'typebot' | 'sessionId' | 'resultId'>
) => {
  sessionStorage.setItem('typebotPaymentInProgress', JSON.stringify(state))
}

export const getPaymentInProgressInStorage = () => {
  try {
    return sessionStorage.getItem('typebotPaymentInProgress')
  } catch {
    return null
  }
}

export const removePaymentInProgressFromStorage = () => {
  sessionStorage.removeItem('typebotPaymentInProgress')
}
