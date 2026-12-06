import type { PreviewRow } from '@/features/ai-report-assistant/types'

export const defaultPrompt =
  'Quero visualizar todos os pedidos de venda dos últimos 30 dias, agrupados por cliente, mostrando o valor total e a quantidade de pedidos.'

export const suggestions = [
  {
    label: 'Pedidos por cliente',
    prompt: defaultPrompt,
  },
  {
    label: 'Vendas por período',
    prompt: 'Mostrar o total de vendas por período semanal nos últimos 90 dias, ordenado por data.',
  },
  {
    label: 'Produtos mais vendidos',
    prompt: 'Listar os 20 produtos mais vendidos no último mês com quantidade faturada e receita total.',
  },
  {
    label: 'Faturamento por empresa',
    prompt: 'Apresentar o faturamento bruto e líquido por empresa no trimestre atual.',
  },
]

export const previewRows: PreviewRow[] = [
  { customer: 'Metalúrgica Horizonte Ltda.', orders: 14, total: 'R$ 184.920,00', lastOrder: '03/12/2026' },
  { customer: 'Distribuidora Paulista S.A.', orders: 11, total: 'R$ 142.350,40', lastOrder: '02/12/2026' },
  { customer: 'Construtora Vale Verde Eireli', orders: 9, total: 'R$ 98.710,00', lastOrder: '30/11/2026' },
  { customer: 'Indústria Têxtil Campinas Ltda.', orders: 7, total: 'R$ 76.480,90', lastOrder: '28/11/2026' },
  { customer: 'Supermercados União do Sul', orders: 6, total: 'R$ 54.120,00', lastOrder: '24/11/2026' },
  { customer: 'Comercial Atlântica Ltda.', orders: 4, total: 'R$ 39.840,50', lastOrder: '19/11/2026' },
]
