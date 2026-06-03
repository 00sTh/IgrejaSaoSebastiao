import type { Metadata } from 'next'
import LegalPage, { LegalSection } from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Política de Privacidade e proteção de dados da Paróquia São Sebastião de Ponte Nova, MG.',
  alternates: { canonical: '/politica-de-privacidade' },
}

const sections: LegalSection[] = [
  { icon: 'fas fa-info-circle', title: '1. Objetivo', paragraphs: ['Esta Política descreve como a Paróquia São Sebastião trata dados pessoais enviados pelo formulário de contato, em conformidade com a LGPD.'] },
  { icon: 'fas fa-database', title: '2. Dados Coletados', items: ['Nome;', 'Endereço de e-mail;', 'Conteúdo da mensagem enviada voluntariamente.'] },
  { icon: 'fas fa-bullseye', title: '3. Finalidade', paragraphs: ['Os dados são usados exclusivamente para responder solicitações, prestar informações paroquiais e realizar atendimento pastoral direto.'] },
  { icon: 'fas fa-gavel', title: '4. Base Legal', paragraphs: ['O tratamento fundamenta-se no legítimo interesse da paróquia em responder comunicações e no consentimento demonstrado pelo envio voluntário do formulário.'] },
  { icon: 'fas fa-clock', title: '5. Retenção', paragraphs: ['As mensagens são mantidas pelo tempo necessário ao atendimento e excluídas ou anonimizadas quando deixam de ser necessárias, salvo obrigação legal.'] },
  { icon: 'fas fa-share-alt', title: '6. Compartilhamento', paragraphs: [<><strong>Os dados não são vendidos, alugados nem compartilhados para fins comerciais.</strong> O compartilhamento ocorre apenas por obrigação legal.</>] },
  { icon: 'fas fa-cookie-bite', title: '7. Cookies', paragraphs: ['Não utilizamos cookies de rastreamento, analytics de terceiros ou monitoramento comportamental. Cookies técnicos podem ser usados quando necessários ao funcionamento e à segurança.'] },
  { icon: 'fas fa-user-shield', title: '8. Direitos do Titular', items: ['Acessar os dados tratados;', 'Solicitar correção ou exclusão;', 'Revogar o consentimento;', 'Solicitar informações sobre compartilhamento.'] },
  { icon: 'fas fa-envelope', title: '9. Contato e Encarregado de Dados', items: [<>E-mail: <a href="mailto:contato@igrejasaosebastiao.com.br">contato@igrejasaosebastiao.com.br</a></>, 'Telefone: (31) 3881-1401', 'Endereço: Praça Getúlio Vargas, 92 - Centro, Ponte Nova/MG'] },
]

export default function PrivacidadePage() {
  return <LegalPage icon="fas fa-user-shield" title="Política de Privacidade" description="Como tratamos e protegemos os dados pessoais enviados por meio deste site." sections={sections} relatedHref="/termos-de-uso" relatedLabel="Termos de Uso" />
}
