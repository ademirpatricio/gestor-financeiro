import { Link } from 'react-router-dom'
import { controlador } from './controlador'
import { PaginaLegal, Secao } from './PaginaLegal'

export function Termos() {
  const { nome, nomeFantasia, cnpj, cidade, email } = controlador
  return (
    <PaginaLegal titulo="Termos de Uso">
      <p className="leading-relaxed">
        Ao criar uma conta no Grana, você concorda com estes termos. Eles são curtos de propósito.
        Leia com calma e, se tiver dúvida, fale com a gente.
      </p>

      <Secao titulo="1. O que é o Grana">
        <p>
          O Grana é uma ferramenta para anotar o que entra e o que sai e acompanhar seu mês. Ele é
          oferecido por {nome} ({nomeFantasia}), CNPJ {cnpj}.
        </p>
      </Secao>

      <Secao titulo="2. Quem pode usar">
        <p>Você precisa ter 18 anos ou mais e informar dados verdadeiros no cadastro.</p>
      </Secao>

      <Secao titulo="3. Sua conta">
        <p>
          Guarde sua senha com cuidado. Tudo o que acontecer na sua conta é de sua
          responsabilidade. Se achar que alguém entrou nela, avise em{' '}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </Secao>

      <Secao titulo="4. Uso correto">
        <p>Ao usar o Grana, você se compromete a não:</p>
        <ul>
          <li>tentar acessar contas ou dados de outras pessoas;</li>
          <li>atacar, sobrecarregar ou tentar quebrar a segurança do serviço;</li>
          <li>usar o Grana para algo ilegal;</li>
          <li>copiar ou revender o serviço sem autorização.</li>
        </ul>
      </Secao>

      <Secao titulo="5. Gratuito hoje, planos pagos no futuro">
        <p>
          Hoje o Grana é gratuito. No futuro, podem existir planos pagos com recursos extras. Se
          isso acontecer, avisaremos com antecedência, e nada será cobrado sem a sua concordância.
        </p>
      </Secao>

      <Secao titulo="6. O que o Grana não é">
        <p>
          O Grana ajuda você a se organizar. Ele não é consultoria financeira, contábil ou de
          investimentos. As decisões sobre seu dinheiro são suas. Os valores que você vê dependem
          do que você registra.
        </p>
      </Secao>

      <Secao titulo="7. Disponibilidade">
        <p>
          O Grana está em fase beta, em testes. Trabalhamos para o serviço ficar no ar, mas pode haver pausas para manutenção, falhas e mudanças nos recursos.
          Podemos mudar ou encerrar recursos, avisando quando possível.
        </p>
        <p>
          Por ser um serviço gratuito em beta, não mantemos cópias de segurança do banco de dados.
          Se houver uma falha grave, seus dados podem ser perdidos. Baixe uma cópia dos seus dados
          em Configurações de tempos em tempos.
        </p>
      </Secao>

      <Secao titulo="8. Seus dados e a privacidade">
        <p>
          Os lançamentos que você registra são seus. Explicamos como cuidamos deles na{' '}
          <Link to="/privacidade">Política de Privacidade</Link>.
        </p>
      </Secao>

      <Secao titulo="9. Encerrar a conta">
        <p>
          Você pode parar de usar o Grana e excluir a conta quando quiser, em Configurações, ou
          pedir por <a href={`mailto:${email}`}>{email}</a>. Podemos suspender contas que violem
          estes termos.
        </p>
      </Secao>

      <Secao titulo="10. Propriedade">
        <p>
          A marca, o visual e o código do Grana pertencem a {nomeFantasia}. Você ganha o direito de
          usar o serviço, mas não de copiá-lo.
        </p>
      </Secao>

      <Secao titulo="11. Responsabilidade">
        <p>
          Respondemos pelo que a lei determina. Não respondemos por perdas causadas por uso
          indevido da conta, por dados informados errados ou por serviços de terceiros fora do
          nosso controle.
        </p>
      </Secao>

      <Secao titulo="12. Lei aplicável">
        <p>
          Valem as leis do Brasil. Para consumidores, fica garantido o foro do seu domicílio. Nos
          demais casos, o foro é o de {cidade}.
        </p>
      </Secao>

      <Secao titulo="13. Mudanças nos termos">
        <p>
          Se os termos mudarem de forma relevante, avisamos antes no site ou por e-mail. Continuar
          usando depois do aviso significa que você concorda com a nova versão.
        </p>
      </Secao>
    </PaginaLegal>
  )
}
