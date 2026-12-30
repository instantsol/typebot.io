import { guessApiHost } from '@/utils/guessApiHost'
import { isNotEmpty } from '@typebot.io/lib'
import { ContinueChatResponse, Message } from '@typebot.io/schemas'
import ky from 'ky'

// Without it a reply that never comes back leaves the typing dots forever.
// Long on purpose: webhooks and AI answers can take a while
export const continueChatTimeout = 120_000

export const continueChatQuery = async ({
  apiHost,
  message,
  sessionId,
}: {
  apiHost?: string
  message?: Message
  sessionId: string
}) => {
  try {
    const data = await ky
      .post(
        `${
          isNotEmpty(apiHost) ? apiHost : guessApiHost()
        }/api/v1/sessions/${sessionId}/continueChat`,
        {
          json: {
            message,
          },
          timeout: continueChatTimeout,
        }
      )
      .json<ContinueChatResponse>()

    return { data }
  } catch (error) {
    return { error }
  }
}
