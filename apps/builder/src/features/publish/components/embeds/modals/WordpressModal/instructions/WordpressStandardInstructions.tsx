import { OrderedList, ListItem, Stack, Text, Code } from '@chakra-ui/react'
import { useState } from 'react'
import { StandardSettings } from '../../../settings/StandardSettings'
import { JavascriptStandardSnippet } from '../../Javascript/JavascriptStandardSnippet'
import { WordpressPluginWarning } from './WordpressPluginWarning'

export const WordpressStandardInstructions = () => {
  const [inputValues, setInputValues] = useState<{
    heightLabel: string
    widthLabel?: string
  }>({
    heightLabel: '100%',
    widthLabel: '100%',
  })

  return (
    <OrderedList spacing={4} pl={5}>
      <ListItem>
        <WordpressPluginWarning />
      </ListItem>
      <ListItem>
        <Stack spacing={4}>
          <StandardSettings
            onUpdateWindowSettings={(settings) =>
              setInputValues({ ...settings })
            }
          />
          <Text>
            Add a <Code>Custom HTML</Code> block where the chat should appear
            and paste the following code snippet:
          </Text>
          <JavascriptStandardSnippet {...inputValues} />
          <Text>
            Note: WordPress removes scripts when your user is not allowed to add
            them. If the chat does not show up, ask an administrator to add the
            block.
          </Text>
        </Stack>
      </ListItem>
    </OrderedList>
  )
}
