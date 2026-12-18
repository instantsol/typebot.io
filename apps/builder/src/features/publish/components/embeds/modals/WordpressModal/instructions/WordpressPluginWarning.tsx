import { Code, Text } from '@chakra-ui/react'

// The plugin always loads the upstream library from a CDN, and the first library
// loaded on a page wins
export const WordpressPluginWarning = () => (
  <Text>
    If the <Code>Typebot</Code> plugin is installed, deactivate it: it loads
    another version of the chat.
  </Text>
)
