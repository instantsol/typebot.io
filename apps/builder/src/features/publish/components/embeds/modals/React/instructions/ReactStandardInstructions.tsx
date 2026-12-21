import { Code, ListItem, OrderedList, Stack, Text } from '@chakra-ui/react'
import { useState } from 'react'
import { StandardSettings } from '../../../settings/StandardSettings'
import { ReactStandardSnippet } from '../ReactStandardSnippet'

export const ReactStandardInstructions = () => {
  const [inputValues, setInputValues] = useState<{
    widthLabel?: string
    heightLabel: string
  }>({
    heightLabel: '100%',
    widthLabel: '100%',
  })

  return (
    <OrderedList spacing={4} pl={5}>
      <ListItem>
        <Stack spacing={4}>
          <StandardSettings
            onUpdateWindowSettings={(settings) =>
              setInputValues({ ...settings })
            }
          />
          <Text>Add this component to your project:</Text>
          <ReactStandardSnippet {...inputValues} />
        </Stack>
      </ListItem>
      <ListItem>
        <Text>
          Render <Code>{'<TypebotStandard />'}</Code> where the chat should
          appear.
        </Text>
      </ListItem>
    </OrderedList>
  )
}
