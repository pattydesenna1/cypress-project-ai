# Hub de Leitura - Cenários de Cadastro

## Cenário Positivo - Cadastro de novo usuário

- Objetivo: verificar que o usuário pode se cadastrar com dados válidos e acessar o hub de leitura.
- Pré-condições: página inicial do hub de leitura disponível e formulário de cadastro acessível.
- Passos:
  1. Acessar a página do Hub de Leitura.
  2. Abrir o formulário de cadastro.
  3. Preencher nome completo válido.
  4. Preencher e-mail válido.
  5. Inserir senha que atende aos critérios de segurança.
  6. Confirmar a senha corretamente.
  7. Aceitar termos e condições (se aplicável).
  8. Enviar o formulário.
- Resultado esperado:
  - Cadastro concluído com sucesso.
  - O usuário é redirecionado para a área de leitura ou recebe mensagem de boas-vindas.
  - O perfil do novo usuário é exibido corretamente.

## Cenário Negativo - Cadastro com e-mail inválido e senha fraca

- Objetivo: verificar que o sistema bloqueia o cadastro com informações inválidas.
- Pré-condições: página de cadastro disponível.
- Passos:
  1. Acessar a página do Hub de Leitura.
  2. Abrir o formulário de cadastro.
  3. Preencher nome completo válido.
  4. Preencher e-mail inválido (por exemplo, "usuario@dominio" ou "usuario.com").
  5. Inserir senha fraca ou muito curta.
  6. Confirmar a senha corretamente.
  7. Tentar enviar o formulário.
- Resultado esperado:
  - O cadastro não deve ser aceito.
  - Mensagens de erro devem informar que o e-mail é inválido e/ou que a senha deve ser mais forte.
  - O usuário permanece na página de cadastro para corrigir os dados.
