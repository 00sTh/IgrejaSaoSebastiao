import { AdminHeader } from '@/components/admin/AdminUi'

export default function AjudaAdminPage() {
  return (
    <>
      <AdminHeader
        title="Guia do painel"
        description="Manual em linguagem simples para quem cuida do conteúdo do site da Paróquia."
      />

      <section className="admin-card">
        <h2>Primeiros passos</h2>
        <ol>
          <li><strong>Entre no painel</strong> em <code>https://paroquiasaosebastiaopn.com.br/admin</code> com sua conta.</li>
          <li>O menu lateral lista todas as seções que você pode editar.</li>
          <li>Em cada seção você verá uma lista. Clique em <strong>Novo</strong> para criar ou em um item da lista para editar.</li>
          <li>Sempre clique em <strong>Salvar</strong> ao terminar. Mudanças sem salvar são perdidas.</li>
          <li>O site público atualiza em poucos segundos depois de salvar.</li>
        </ol>
      </section>

      <section className="admin-card">
        <h2>Regras gerais</h2>
        <ul>
          <li><strong>Ativo / Inativo:</strong> a maioria dos itens tem um botão liga/desliga. Item inativo continua salvo no banco mas <strong>não aparece</strong> no site público. Use isso para esconder algo temporariamente sem apagar.</li>
          <li><strong>Ordem:</strong> alguns itens têm um campo de ordem numérica. Quanto menor o número, mais cedo aparece na página.</li>
          <li><strong>Imagens:</strong> aceita PNG, JPG, GIF, WEBP. Suba a imagem direto no formulário ou use a seção <em>Banco de imagens</em>. O sistema redimensiona automaticamente.</li>
          <li><strong>Apagar é permanente.</strong> Antes de apagar, verifique se não é melhor só desativar.</li>
          <li><strong>Texto formatado:</strong> alguns campos aceitam HTML simples (negrito, itálico, link). Outros são texto puro. O painel sinaliza.</li>
        </ul>
      </section>

      <section className="admin-card">
        <h2>Notícias</h2>
        <p>Tudo que aparece em <code>/noticias</code> do site público.</p>
        <ul>
          <li><strong>Título:</strong> nome da notícia (sai como título da página).</li>
          <li><strong>Subtítulo:</strong> linha curta abaixo do título.</li>
          <li><strong>Conteúdo:</strong> texto completo. Aceita formatação.</li>
          <li><strong>Imagem:</strong> capa que aparece no card da listagem.</li>
          <li><strong>Tipo:</strong> categoria (Notícia, Evento, Aviso).</li>
        </ul>
        <p><em>Dica:</em> escreva um subtítulo curto e direto — é o que o povo lê antes de clicar.</p>
      </section>

      <section className="admin-card">
        <h2>Horários de Missas</h2>
        <p>Aparece em <code>/horarios</code> e na home.</p>
        <ul>
          <li><strong>Dia da semana:</strong> Segunda-feira, Terça-feira... (escreva o nome inteiro).</li>
          <li><strong>Horário:</strong> formato 19:00 (24h).</li>
          <li><strong>Tipo:</strong> Missa, Missa Solene, Missa com Crianças.</li>
          <li><strong>Nome:</strong> opcional, ex: "Missa da Família".</li>
        </ul>
      </section>

      <section className="admin-card">
        <h2>Horários de Confissões</h2>
        <p>Mesma lógica das missas, mas só dia + horário. Aparece na seção Confissões da página de horários.</p>
      </section>

      <section className="admin-card">
        <h2>Comunidades</h2>
        <p>Cada comunidade da paróquia (Bom Pastor, São Geraldo, etc).</p>
        <ul>
          <li><strong>Nome + Bairro:</strong> obrigatórios.</li>
          <li><strong>Endereço:</strong> endereço completo (sai no card).</li>
          <li><strong>Mapa:</strong> URL do Google Maps (clique direito → "O que há aqui" → copie o link).</li>
          <li><strong>Imagem:</strong> foto da capela/igreja.</li>
          <li><strong>Horários:</strong> cada comunidade pode ter horários próprios (missas, novenas, etc) cadastrados separadamente.</li>
        </ul>
      </section>

      <section className="admin-card">
        <h2>Santos</h2>
        <p>Padroeiros e santos veneráveis exibidos em <code>/santos</code>.</p>
        <ul>
          <li><strong>Categoria:</strong> padroeiros, jovens, outros. Filtra na página pública.</li>
          <li><strong>Dia da festa:</strong> formato livre (ex: "20 de janeiro").</li>
          <li><strong>Imagem:</strong> imagem do santo. Se vazio, mostra placeholder com cruz.</li>
        </ul>
      </section>

      <section className="admin-card">
        <h2>Galeria</h2>
        <p>Fotos da paróquia em <code>/galeria</code>.</p>
        <ul>
          <li><strong>Categoria:</strong> ex: Eventos, Sacramentos, Festa Junina. Aparece como filtro.</li>
          <li><strong>Descrição:</strong> opcional, aparece ao abrir a foto em tela cheia.</li>
        </ul>
      </section>

      <section className="admin-card">
        <h2>Vídeos</h2>
        <p>Vídeos do YouTube exibidos em <code>/videos</code> e na home.</p>
        <ul>
          <li>Cole o link completo do YouTube no campo <strong>URL</strong> (ex: <code>https://youtube.com/watch?v=...</code>).</li>
          <li>O sistema extrai o ID e gera o player automaticamente.</li>
          <li>O primeiro vídeo (menor ordem ou mais recente) aparece em destaque na home.</li>
        </ul>
      </section>

      <section className="admin-card">
        <h2>Mensagens de contato</h2>
        <p>Toda mensagem que alguém envia pelo formulário do site aparece aqui.</p>
        <ul>
          <li>Você pode <strong>responder direto pelo painel</strong> — o sistema manda email pro remetente.</li>
          <li>O status muda para "Respondida" automaticamente.</li>
          <li>Mantenha as mensagens lidas marcadas como tal pra não perder de vista as novas.</li>
        </ul>
        <p><em>Atenção:</em> o sistema só manda email se o SMTP estiver configurado em <em>Configurações</em>.</p>
      </section>

      <section className="admin-card">
        <h2>Conteúdo do site</h2>
        <p>Textos que aparecem em várias partes da home (subtítulos, endereço no rodapé, descrição da paróquia, etc).</p>
        <ul>
          <li>Cada bloco tem um <strong>Título</strong> curto e um <strong>Conteúdo</strong> longo.</li>
          <li>Não mexa no campo <strong>Seção</strong> — é o que liga o texto à página certa.</li>
          <li>Se você criar uma seção nova com nome diferente, ela não vai aparecer em lugar nenhum (precisa de mudança no código).</li>
        </ul>
      </section>

      <section className="admin-card">
        <h2>Informações</h2>
        <p>Dados estruturados da paróquia: endereço, telefones, email, CNPJ. Aparecem no rodapé e em algumas seções.</p>
      </section>

      <section className="admin-card">
        <h2>Banco de imagens</h2>
        <p>Biblioteca de imagens reutilizáveis. Suba aqui qualquer foto que você queira usar em vários lugares.</p>
        <ul>
          <li>Cada imagem ganha uma URL — copie e cole onde precisar.</li>
          <li>Não apague imagens em uso, ou os locais que dependem dela vão ficar quebrados.</li>
        </ul>
      </section>

      <section className="admin-card">
        <h2>Imagens do site</h2>
        <p>As imagens fixas do site (logo, hero, fundo). Aqui você troca quando quiser refazer a identidade visual. Tome cuidado — substituir uma imagem reflete na hora no site público.</p>
      </section>

      <section className="admin-card">
        <h2>Configurações</h2>
        <p>Parâmetros do site: nome da paróquia, palavras-chave de SEO, redes sociais, configuração de email.</p>
        <p><em>Não mexa</em> em chaves técnicas (Clerk, Cloudinary) — essas controlam a infraestrutura. Em caso de dúvida, chame o desenvolvedor.</p>
      </section>

      <section className="admin-card">
        <h2>Usuários</h2>
        <p>Lista quem tem acesso ao painel.</p>
        <ul>
          <li>Para <strong>adicionar</strong> um administrador novo: convide pelo Clerk Dashboard e marque <code>role: admin</code> no Public metadata.</li>
          <li>Para <strong>remover</strong> acesso: bloqueie a conta no Clerk.</li>
          <li>Por questão de segurança, mantenha o mínimo de pessoas com acesso administrativo.</li>
        </ul>
      </section>

      <section className="admin-card">
        <h2>Dúvidas comuns</h2>
        <dl>
          <dt><strong>Salvei mas não aparece no site.</strong></dt>
          <dd>Confira se o item está <strong>Ativo</strong>. Dê Ctrl+F5 no navegador pra forçar atualização.</dd>
          <dt><strong>A imagem ficou cortada.</strong></dt>
          <dd>Use proporção quadrada (1:1) para fotos de santos e cards; paisagem (16:9) para banners. O sistema corta o que sobrar do centro.</dd>
          <dt><strong>Apaguei sem querer, como recupero?</strong></dt>
          <dd>O painel não tem desfazer. Pode-se restaurar via backup do banco — chame o desenvolvedor.</dd>
          <dt><strong>O formulário de contato não está mandando email.</strong></dt>
          <dd>Verifique em <em>Configurações</em> se o SMTP está preenchido (servidor, porta, usuário e senha).</dd>
          <dt><strong>Quero mudar uma cor ou layout.</strong></dt>
          <dd>Mudanças visuais exigem código — chame o desenvolvedor.</dd>
        </dl>
      </section>

      <section className="admin-card">
        <h2>Suporte técnico</h2>
        <p>Em caso de erro, painel fora do ar, ou dúvida sobre algo que não está neste guia, entre em contato com o desenvolvedor responsável pela manutenção do site.</p>
        <p>Ao reportar um problema, descreva:</p>
        <ul>
          <li>O que você tentou fazer.</li>
          <li>O que apareceu na tela (mensagem de erro, página em branco, etc).</li>
          <li>Em qual seção do painel aconteceu.</li>
          <li>Se possível, mande um print da tela.</li>
        </ul>
      </section>
    </>
  )
}
