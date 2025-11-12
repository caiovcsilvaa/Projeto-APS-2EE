export const RESPONSE = {
  EXAMPLE: (id: string) => ({
    message: `Exemplo de resposta com ID: ${id}`
  }),
  COMMON: {
    API_KEY_REQUIRED: 'Chave de API é obrigatória',
    INVALID_API_KEY: 'Chave de API inválida'
  },
  USERS: {
    NOT_FOUND: 'Usuário não encontrado',
    CREATED_SUCCESSFULLY: 'Usuário criado com sucesso',
    UPDATED_SUCCESSFULLY: 'Usuário atualizado com sucesso',
    FETCHED_SUCCESSFULLY: 'Usuários buscados com sucesso'
  },
  EMAILS: {
    SEND_SUCCESS_MESSAGE: (from: string, to: string, subject: string) =>
      `E-mail enviado com sucesso de ${from} para ${to} com assunto "${subject}"`,
    SEND_FAILURE_MESSAGE: (
      from: string,
      to: string,
      subject: string,
      error?: string
    ) =>
      `Falha ao enviar e-mail de ${from} para ${to} com assunto "${subject}". Erro: ${error || 'N/A'}`,
    MAGIC_LINK_AUTH_TEMPLATE: (link: string) => ({
      subject: 'Link de autenticação',
      text: `Olá, clique no link abaixo para autenticar sua conta: ${link}`,
      html: `<p>Olá,</p><p>Clique no link abaixo para autenticar sua conta:</p><a href="${link}">Autenticar</a>`
    }),
    MAGIC_LINK_INACTIVATED_ACCOUNT_TEMPLATE: () => ({
      subject: 'Conta não existente ou inativada',
      text: 'Olá, sua conta não existe ou está inativada. Contate o suporte para mais informações.',
      html: `<p>Olá,</p><p> Sua conta não existe ou está inativada. Contate o suporte para mais informações.</p>`
    }),
    OTP_AUTH_TEMPLATE: (otp: string) => ({
      subject: 'Seu código de autenticação',
      text: `Seu código de autenticação é: ${otp}`,
      html: `<p>Seu código de autenticação é: <strong>${otp}</strong></p>`
    }),
    OTP_INACTIVATED_ACCOUNT_TEMPLATE: () => ({
      subject: 'Conta não existente ou inativada',
      text: 'Olá, sua conta não existe ou está inativada. Contate o suporte para mais informações.',
      html: `<p>Olá,</p><p> Sua conta não existe ou está inativada. Contate o suporte para mais informações.</p>`
    }),
    TEST_ERROR: 'Erro ao enviar e-mail de teste'
  },
  AUTH: {
    MISSING_EMAIL: 'Email é obrigatório',
    INVALID_CREDENTIALS: 'Credenciais inválidas',
    INVALID_TOKEN: 'Token inválido',
    INVALID_OTP: 'OTP inválido',
    PROFILE_FETCHED_SUCCESSFULLY: 'Perfil do usuário obtido com sucesso',
    SEND_EMAIL_AUTH_SUCCESS: 'Enviado e-mail com intruções de autenticação',
    GENERATE_TOKEN_SUCCESS: 'Token gerado com sucesso',
    USER_NOT_FOUND: 'Usuário não encontrado'
  }
}
