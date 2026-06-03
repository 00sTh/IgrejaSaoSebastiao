import type { Metadata } from 'next'
import LegalPage, { LegalSection } from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: 'Termos de Uso do site da Paróquia São Sebastião de Ponte Nova, MG.',
  alternates: { canonical: '/termos-de-uso' },
}

const sections: LegalSection[] = [
  { icon: 'fas fa-info-circle', title: '1. Sobre Este Site', paragraphs: [<>Este site é mantido pela <strong>Paróquia São Sebastião de Ponte Nova</strong>, entidade religiosa sem fins lucrativos vinculada à Arquidiocese de Mariana.</>, 'O objetivo é exclusivamente informativo e pastoral: divulgar missas, eventos, notícias paroquiais, comunidades e conteúdo de edificação espiritual.'] },
  { icon: 'fas fa-check-circle', title: '2. Uso Permitido', paragraphs: ['Ao acessar este site, o usuário concorda em utilizá-lo apenas para fins lícitos e compatíveis com sua finalidade informativa e religiosa.'], items: ['Consultar horários de missas e sacramentos;', 'Acompanhar notícias e avisos paroquiais;', 'Conhecer as comunidades vinculadas à paróquia;', 'Entrar em contato com a secretaria paroquial.'] },
  { icon: 'fas fa-copyright', title: '3. Propriedade Intelectual', paragraphs: ['Textos, fotografias, logotipo, layout e demais elementos visuais pertencem à Paróquia São Sebastião ou são usados com autorização. A reprodução não comercial é permitida com citação da fonte.'] },
  { icon: 'fas fa-external-link-alt', title: '4. Links Externos', paragraphs: ['Links externos são fornecidos por conveniência. A paróquia não se responsabiliza pelo conteúdo ou pelas políticas de sites de terceiros.'] },
  { icon: 'fas fa-shield-alt', title: '5. Limitação de Responsabilidade', paragraphs: ['A paróquia busca manter as informações atualizadas, mas recomenda confirmar informações urgentes diretamente com a secretaria.'] },
  { icon: 'fas fa-balance-scale', title: '6. Legislação Aplicável', paragraphs: ['Estes Termos são regidos pela legislação brasileira. Eventuais litígios serão submetidos ao foro da Comarca de Ponte Nova, Minas Gerais.'] },
  { icon: 'fas fa-envelope', title: '7. Contato', items: [<>E-mail: <a href="mailto:contato@igrejasaosebastiao.com.br">contato@igrejasaosebastiao.com.br</a></>, 'Telefone: (31) 3881-1401', 'Endereço: Praça Getúlio Vargas, 92 - Centro, Ponte Nova/MG'] },
]

export default function TermosPage() {
  return <LegalPage icon="fas fa-file-contract" title="Termos de Uso" description="Condições que regem o uso do site da Paróquia São Sebastião de Ponte Nova, MG." sections={sections} relatedHref="/politica-de-privacidade" relatedLabel="Política de Privacidade" />
}
