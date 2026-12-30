import { Button } from './Button'
import { statusScreenStyle } from '@/utils/statusScreenStyle'

type Props = {
  message?: string
  buttonLabel?: string
  onRestart: () => void
}

export const CrashMessage = (props: Props) => (
  <div
    class="h-full w-full flex justify-center items-center flex-col gap-4 p-4"
    style={statusScreenStyle}
  >
    <p class="text-center">
      {props.message ?? 'Ocorreu um erro ao exibir este chat.'}
    </p>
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
      {props.buttonLabel ?? 'Reiniciar chat'}
    </Button>
  </div>
)
