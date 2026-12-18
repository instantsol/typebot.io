import { Button } from './Button'

type Props = {
  onRestart: () => void
}

export const CrashMessage = (props: Props) => (
  <div class="h-full w-full flex justify-center items-center flex-col gap-4 p-4">
    <p class="text-center">Something went wrong while displaying this chat.</p>
    <Button
      type="button"
      // The bot theme may not be loaded: don't rely on its CSS variables
      style={{
        'background-color': '#0042DA',
        color: '#fff',
        'border-radius': '6px',
      }}
      onClick={() => props.onRestart()}
    >
      Restart chat
    </Button>
  </div>
)
