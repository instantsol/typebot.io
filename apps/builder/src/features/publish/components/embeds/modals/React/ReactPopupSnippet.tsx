import { CodeEditor } from '@/components/inputs/CodeEditor'
import { useTypebot } from '@/features/editor/providers/TypebotProvider'
import { PopupProps } from '@typebot.io/nextjs'
import {
  parseApiHostValue,
  parseInitPopupCode,
  parseReactComponentCode,
} from '../../snippetParsers'

export const ReactPopupSnippet = ({
  autoShowDelay,
}: Pick<PopupProps, 'autoShowDelay'>) => {
  const { typebot } = useTypebot()

  const snippet = parseReactComponentCode({
    componentName: 'TypebotPopup',
    initCode: parseInitPopupCode({
      typebot: typebot?.publicId ?? '',
      apiHost: parseApiHostValue(typebot?.customDomain),
      autoShowDelay,
    }),
    jsx: 'null',
    elementToRemove: 'typebot-popup',
  })

  return <CodeEditor value={snippet} lang="javascript" isReadOnly />
}
