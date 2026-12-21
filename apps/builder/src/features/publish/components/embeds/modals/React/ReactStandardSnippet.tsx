import { CodeEditor } from '@/components/inputs/CodeEditor'
import { useTypebot } from '@/features/editor/providers/TypebotProvider'
import {
  parseApiHostValue,
  parseInitStandardCode,
  parseReactComponentCode,
} from '../../snippetParsers'

type ReactStandardSnippetProps = { widthLabel?: string; heightLabel: string }

export const ReactStandardSnippet = ({
  widthLabel,
  heightLabel,
}: ReactStandardSnippetProps) => {
  const { typebot } = useTypebot()
  const snippet = parseReactComponentCode({
    componentName: 'TypebotStandard',
    initCode: parseInitStandardCode({
      typebot: typebot?.publicId ?? '',
      apiHost: parseApiHostValue(typebot?.customDomain),
    }),
    jsx: `<typebot-standard style={{ width: "${widthLabel}", height: "${heightLabel}" }} />`,
  })

  return <CodeEditor value={snippet} lang="javascript" isReadOnly />
}
