import { Code, ListItem, OrderedList, Stack, Text } from '@chakra-ui/react'
import { useState } from 'react'
import { PopupSettings } from '../../../settings/PopupSettings'
import { ReactPopupSnippet } from '../ReactPopupSnippet'

export const ReactPopupInstructions = () => {
  const [inputValue, setInputValue] = useState<number>()

  return (
    <OrderedList spacing={4} pl={5}>
      <ListItem>
        <Stack spacing={4}>
          <PopupSettings
            onUpdateSettings={(settings) =>
              setInputValue(settings.autoShowDelay)
            }
          />
          <Text>Add this component to your project:</Text>
          <ReactPopupSnippet autoShowDelay={inputValue} />
        </Stack>
      </ListItem>
      <ListItem>
        <Text>
          Render <Code>{'<TypebotPopup />'}</Code> once, for example in your
          main layout.
        </Text>
      </ListItem>
    </OrderedList>
  )
}
