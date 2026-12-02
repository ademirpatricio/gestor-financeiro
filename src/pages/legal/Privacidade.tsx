import { Link } from 'react-router-dom'
import { controlador } from './controlador'
import { PaginaLegal, Secao } from './PaginaLegal'

export function Privacidade() {
  const { nome, nomeFantasia, cnpj, cidade, email } = controlador
  return (
    <PaginaLegal titulo="Política de Privacidade">
      <p className="leading-relaxed">
        O Grana é um controle financeiro simples. Para ele funcionar, a gente precisa de alguns
        dados seus. Aqui você vê quais são, por que pedimos, com quem passam e como pedir a
        exclusão. Seguimos a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).
      </p>

      <Secao titulo="1. Quem cuida dos seus dados">
        <p>
          O responsável pelos dados (o "controlador") é {nome}, que atua como {nomeFantasia}, CNPJ{' '}
          {cnpj}, de {cidade}.
        </p>
        <p>
          Para falar sobre privacidade, escreva para <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </Secao>

      <Secao titulo="2. Quais dados coletamos">
        <ul>
          <li>Dados da conta: nome, e-mail e senha. A senha é guardada de forma protegida, e nós não conseguimos ler.</li>
          <li>Dados que você registra: lançamentos (valores, datas, descrições) e categorias.</li>
          <li>Dados de uso, se você aceitar: como a página é usada, por meio do Microsoft Clarity (cliques, rolagem e gravações de tela).</li>
          <li>Mensagens que você nos enviar por e-mail ou WhatsApp, como pedidos de suporte.</li>
        </ul>
        <p>
          Nas telas logadas (seus lançamentos e categorias), o Clarity não mostra o conteúdo. Ele
          fica mascarado.
        </p>
        <p>
          Também mostramos na página inicial fotos e nomes de pessoas que usam o Grana. Todas
          autorizaram o uso.
        </p>
      </Secao>

      <Secao titulo="3. Para que usamos e em que base legal">
        <ul>
          <li>Criar sua conta, guardar seus lançamentos e mostrar seu painel. Base: execução do contrato (art. 7, V da LGPD).</li>
          <li>Enviar e-mails do serviço, como boas-vindas e redefinição de senha. Base: execução do contrato.</li>
          <li>Enviar lembretes e novidades. Base: legítimo interesse, com link para você parar de receber quando quiser.</li>
          <li>Entender como o site é usado e melhorá-lo, com o Clarity. Base: seu consentimento (art. 7, I), que você pode negar ou retirar.</li>
          <li>Responder seu contato. Base: execução do contrato ou procedimentos preliminares.</li>
        </ul>
        <p>Não vendemos seus dados e não usamos seus lançamentos para publicidade.</p>
      </Secao>

      <Secao titulo="4. Com quem os dados passam">
        <p>Usamos empresas que ajudam o Grana a funcionar. Elas tratam os dados só para isso.</p>
        <ul>
          <li>Supabase: banco de dados e login. Os dados ficam em São Paulo, no Brasil.</li>
          <li>Vercel: hospedagem do site (Estados Unidos).</li>
          <li>Resend: envio de e-mails (Estados Unidos). Guarda seu nome e e-mail.</li>
          <li>Microsoft Clarity: análise de uso (Estados Unidos), só se você aceitar.</li>
        </ul>
        <p>
          Alguns desses serviços ficam fora do Brasil. Nesses casos, os dados seguem as regras do
          art. 33 da LGPD, com cláusulas contratuais dos próprios fornecedores.
        </p>
        <p>Também podemos informar dados a autoridades quando a lei exigir.</p>
      </Secao>

      <Secao titulo="5. Por quanto tempo guardamos">
        <p>
          Guardamos seus dados enquanto sua conta existir. Se você pedir a exclusão, apagamos a
          conta, os lançamentos, as categorias e seu contato no serviço de e-mail. Os dados
          apagados não ficam em cópias de segurança do banco. Você pode baixar uma cópia dos seus
          dados em Configurações, a qualquer momento.
        </p>
        <p>
          Se você aceitar a análise de uso, o Clarity guarda as gravações de tela por 30 dias e os
          dados de cliques e mapas de calor por até 13 meses, conforme as regras do próprio
          serviço.
        </p>
        <p>
          Podemos guardar o mínimo necessário para cumprir obrigações legais ou nos defender em
          um processo.
        </p>
      </Secao>

      <Secao titulo="6. Seus direitos">
        <p>Você pode pedir a qualquer momento (art. 18 da LGPD):</p>
        <ul>
          <li>confirmar que tratamos seus dados e acessá-los;</li>
          <li>corrigir dados incompletos ou errados;</li>
          <li>receber uma cópia dos seus dados;</li>
          <li>apagar seus dados;</li>
          <li>saber com quem compartilhamos;</li>
          <li>retirar o consentimento e se opor a um tratamento.</li>
        </ul>
        <p>
          Dentro do app, em Configurações, você baixa uma cópia dos seus dados e exclui a sua conta
          na hora. A exclusão apaga a conta, os lançamentos e as categorias, e remove seu e-mail
          da nossa lista de contatos. Para os demais pedidos, escreva para{' '}
          <a href={`mailto:${email}`}>{email}</a>. Respondemos em até 15 dias. Você também pode
          reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </Secao>

      <Secao titulo="7. Cookies e análise de uso">
        <p>
          Usamos o armazenamento do navegador para manter você logado. Isso é necessário para o
          Grana funcionar.
        </p>
        <p>
          O Clarity só é ativado depois que você aceitar no aviso do site. Se negar, ele não
          carrega.
        </p>
      </Secao>

      <Secao titulo="8. E-mails">
        <p>
          E-mails de lembrete e novidades têm um link para você parar de receber. E-mails ligados
          ao funcionamento da conta, como redefinição de senha, continuam chegando.
        </p>
      </Secao>

      <Secao titulo="9. Segurança">
        <p>
          Usamos conexão protegida (HTTPS), senhas guardadas de forma protegida e acesso restrito
          ao banco. Nenhum sistema é 100% seguro. Se houver um incidente que possa te afetar,
          avisaremos você e a ANPD, como manda a lei.
        </p>
      </Secao>

      <Secao titulo="10. Idade mínima">
        <p>O Grana é para maiores de 18 anos. Não coletamos dados de menores de propósito.</p>
      </Secao>

      <Secao titulo="11. Mudanças nesta política">
        <p>
          Se algo importante mudar, avisamos no site ou por e-mail. A data no topo mostra a última
          atualização. Veja também os <Link to="/termos">Termos de Uso</Link>.
        </p>
      </Secao>
    </PaginaLegal>
  )
}
