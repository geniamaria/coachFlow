import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-3xl rounded-xl border bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">Política de Privacidade</h1>
        <p className="mt-2 text-sm text-gray-500">Última atualização: 16 de dezembro de 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-gray-700">
          <section>
            <h2 className="text-lg font-semibold text-gray-900">1. Introdução</h2>
            <p>
              O CoachFlow é uma plataforma de gestão para personal trainers. Esta política descreve
              como os dados são tratados quando utiliza a aplicação web e a aplicação Android.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">2. Dados recolhidos</h2>
            <p>
              A aplicação permite ao personal trainer registar dados necessários à gestão do serviço,
              como: nome, email, telefone, data de nascimento, objetivo, plano, notas, agendamentos,
              planos de treino, avaliações físicas e metas de clientes. São também recolhidas as
              credenciais de acesso do administrador para autenticação.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">3. Utilização dos dados</h2>
            <p>
              Os dados são utilizados exclusivamente para fornecer as funcionalidades da aplicação
              (gestão de clientes, agenda, treinos, progresso e metas) e para autenticação do acesso.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">4. Armazenamento e segurança</h2>
            <p>
              Os dados são armazenados numa base de dados PostgreSQL configurada pelo responsável
              pela aplicação. A comunicação com o serviço de produção deve ocorrer sobre HTTPS. O
              acesso à aplicação é protegido por autenticação.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">5. Partilha de dados</h2>
            <p>
              Os dados não são vendidos nem partilhados com terceiros para fins de marketing. Podem
              ser processados apenas pelos serviços de infraestrutura necessários ao funcionamento
              da aplicação (alojamento e base de dados), sob configuração do responsável.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">6. Retenção e controlo</h2>
            <p>
              Os dados permanecem na base de dados enquanto forem necessários para o funcionamento do
              serviço. O responsável pela aplicação pode editar ou eliminar registos através das
              funcionalidades disponíveis.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">7. Contacto</h2>
            <p>
              Para questões relacionadas com privacidade, contacte:{" "}
              <a className="text-green-700 underline" href="mailto:contacto@coachflow.com">
                contacto@coachflow.com
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-10">
          <Link href="/login" className="text-sm font-medium text-green-700 hover:underline">
            Voltar ao início
          </Link>
        </div>
      </div>
    </main>
  );
}
