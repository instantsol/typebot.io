import { OrderedList, ListItem, Stack, Text, Code } from '@chakra-ui/react'
import { useState } from 'react'
import { PopupSettings } from '../../../settings/PopupSettings'
import { JavascriptPopupSnippet } from '../../Javascript/JavascriptPopupSnippet'
import { WordpressFooterInstructions } from './WordpressFooterInstructions'
import { WordpressPluginWarning } from './WordpressPluginWarning'

export const WordpressPopupInstructions = () => {
  const [autoShowDelay, setAutoShowDelay] = useState<number>()

  return (
    <OrderedList spacing={4} pl={5}>
      <ListItem>
        <WordpressPluginWarning />
      </ListItem>
      <ListItem>
        <WordpressFooterInstructions />
      </ListItem>
      <ListItem>
        <Stack spacing={4}>
          <PopupSettings
            onUpdateSettings={(settings) =>
              setAutoShowDelay(settings.autoShowDelay)
            }
          />
          <Text>
            Paste the following code snippet in the <Code>Footer</Code> field:
          </Text>
          <JavascriptPopupSnippet autoShowDelay={autoShowDelay} />
        </Stack>
      </ListItem>
    </OrderedList>
  )
}
