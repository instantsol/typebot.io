import { CodeEditor } from '@/components/inputs/CodeEditor'
import { useTypebot } from '@/features/editor/providers/TypebotProvider'
import { BubbleProps } from '@typebot.io/nextjs'
import {
  parseApiHostValue,
  parseInitBubbleCode,
  parseReactComponentCode,
} from '../../snippetParsers'

export const ReactBubbleSnippet = ({
  theme,
  previewMessage,
}: Pick<BubbleProps, 'theme' | 'previewMessage'>) => {
  const { typebot } = useTypebot()

  const snippet = parseReactComponentCode({
    componentName: 'TypebotBubble',
    initCode: parseInitBubbleCode({
      typebot: typebot?.publicId ?? '',
      apiHost: parseApiHostValue(typebot?.customDomain),
      theme: {
        ...theme,
        chatWindow: {
          backgroundColor:
            typebot?.theme.general?.background?.content ?? '#fff',
        },
      },
      previewMessage,
    }),
    jsx: 'null',
    elementToRemove: 'typebot-bubble',
  })

  return <CodeEditor value={snippet} lang="javascript" isReadOnly />
}
