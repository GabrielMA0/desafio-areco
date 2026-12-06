import type { Report } from '@/features/reports/types'

export const initialReports: Report[] = [
  {
    id: 'REL-0101',
    name: 'Relatório de Entregas por Data/Pedido',
    description: 'Acompanhamento de entregas programadas e realizadas por data prevista e número do pedido.',
    author: 'Carlos Mendes',
    updatedAt: '02/12/2026 14:20',
  },
  {
    id: 'REL-0108',
    name: 'Relatório de Pedidos',
    description: 'Listagem analítica de pedidos de venda emitidos com situação comercial, vendedor e valor líquido.',
    author: 'Ana Paula',
    updatedAt: '01/12/2026 09:45',
  },
  {
    id: 'REL-0115',
    name: 'Curva ABC de Itens de Vendas por Empresa',
    description: 'Classificação de itens por participação no faturamento bruto e margem por filial.',
    author: 'Roberto Farias',
    updatedAt: '29/11/2026 17:12',
  },
  {
    id: 'REL-0122',
    name: 'Programação de Entregas',
    description: 'Agenda semanal de expedição por transportadora, rota e janela de recebimento do cliente.',
    author: 'Mariana Costa',
    updatedAt: '27/11/2026 11:05',
  },
  {
    id: 'REL-0129',
    name: 'Resumo dos Orçamentos',
    description: 'Consolidado de propostas comerciais abertas, convertidas e canceladas com taxa de conversão.',
    author: 'Ana Paula',
    updatedAt: '25/11/2026 16:38',
  },
  {
    id: 'REL-0134',
    name: 'Carteira de Pedidos',
    description: 'Saldo de pedidos pendentes de faturamento agrupados por cliente e prazo de entrega.',
    author: 'Carlos Mendes',
    updatedAt: '22/11/2026 08:50',
  },
  {
    id: 'REL-0140',
    name: 'Faturamento Mensal por Região',
    description: 'Notas fiscais emitidas agrupadas por UF, ticket médio e variação em relação ao mês anterior.',
    author: 'Ana Paula',
    updatedAt: '18/11/2026 15:10',
    createdWithAi: true,
  },
  {
    id: 'REL-0144',
    name: 'Inadimplência por Carteira de Clientes',
    description: 'Títulos vencidos há mais de 15 dias vinculados a pedidos comerciais e limite de crédito.',
    author: 'Roberto Farias',
    updatedAt: '15/11/2026 10:30',
  },
]
