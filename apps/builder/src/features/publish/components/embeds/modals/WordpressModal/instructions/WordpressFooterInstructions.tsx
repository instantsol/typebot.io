import { ExternalLinkIcon } from '@/components/icons'
import { Code, Link, Text, useColorModeValue } from '@chakra-ui/react'

export const WordpressFooterInstructions = () => (
  <Text>
    Install{' '}
    <Link
      href="https://wordpress.org/plugins/insert-headers-and-footers/"
      isExternal
      color={useColorModeValue('blue.500', 'blue.300')}
    >
      the WPCode plugin
      <ExternalLinkIcon mx="2px" />
    </Link>{' '}
    and open <Code>Code Snippets</Code> {'>'} <Code>Header & Footer</Code> in
    your WordPress admin.
  </Text>
)
