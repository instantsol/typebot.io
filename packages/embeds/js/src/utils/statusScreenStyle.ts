// Screens shown before the bot's theme is loaded (loading, errors) have no
// background otherwise: the bubble window is transparent until the chat
// itself is displayed, so the host page shows through
export const statusScreenStyle = {
  'background-color': '#fff',
  color: '#303235',
  'border-radius': 'inherit',
}
