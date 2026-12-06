export type AssistantState =
  | 'initial'
  | 'loading'
  | 'success'
  | 'uninterpretable'
  | 'forbidden'
  | 'saved'

export type PreviewRow = {
  customer: string
  orders: number
  total: string
  lastOrder: string
}
