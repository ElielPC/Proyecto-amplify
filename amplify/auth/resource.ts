import { defineAuth } from '@aws-amplify/backend';

/**
 * Define and configure your auth resource
 * @see https://docs.amplify.aws/gen2/build-a-backend/auth
 */
export const auth = defineAuth({
  loginWith: {
    email: {
      verificationEmailStyle: "CODE",
      verificationEmailSubject: "Bienvenido al proyecto",
      verificationEmailBody:(createCode) =>
      `Usa esto para confirmar tu cuenta: ${createCode()}`,
    },
  },
});
