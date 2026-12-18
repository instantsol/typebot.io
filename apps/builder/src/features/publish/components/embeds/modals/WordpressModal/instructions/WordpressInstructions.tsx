import { WordpressBubbleInstructions } from './WordpressBubbleInstructions'
import { WordpressPopupInstructions } from './WordpressPopupInstructions'
import { WordpressStandardInstructions } from './WordpressStandardInstructions'

type Props = {
  type: 'standard' | 'popup' | 'bubble'
}

export const WordpressInstructions = ({ type }: Props) => {
  switch (type) {
    case 'standard': {
      return <WordpressStandardInstructions />
    }
    case 'popup': {
      return <WordpressPopupInstructions />
    }
    case 'bubble': {
      return <WordpressBubbleInstructions />
    }
  }
}
