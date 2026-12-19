import emailjs from 'emailjs-com';
import { emailJSConfig } from '../config/emailjs';

const WEB3FORMS_KEY = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY;

export function getMailProviderStatus() {
  const hasWeb3Forms =
    Boolean(WEB3FORMS_KEY) && !WEB3FORMS_KEY.includes('your_web3forms_key');
  const hasEmailJS =
    Boolean(emailJSConfig.serviceId) &&
    Boolean(emailJSConfig.templateId) &&
    Boolean(emailJSConfig.userId) &&
    !emailJSConfig.serviceId.includes('your_service_id') &&
    emailJSConfig.serviceId !== 'YOUR_SERVICE_ID';

  return { hasWeb3Forms, hasEmailJS, configured: hasWeb3Forms || hasEmailJS };
}

/**
 * Sends a portfolio message via Web3Forms (preferred if configured) or EmailJS.
 * Passes both `name`/`from_name` and `email`/`from_email` so EmailJS templates
 * matching either convention receive all fields reliably.
 */
export async function sendPortfolioEmail({ name, email, subject, message }) {
  const { hasWeb3Forms, hasEmailJS } = getMailProviderStatus();

  if (hasWeb3Forms) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        name,
        email,
        subject: subject || `Portfolio message from ${name}`,
        message,
        from_name: 'Abhisek Portfolio',
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Web3Forms delivery failed');
    }
    return { provider: 'web3forms' };
  }

  if (hasEmailJS) {
    await emailjs.send(
      emailJSConfig.serviceId,
      emailJSConfig.templateId,
      {
        name,
        from_name: name,
        email,
        from_email: email,
        reply_to: email,
        to_name: 'Abhisek Behera',
        to_email: 'abhisekbehera506@gmail.com',
        subject,
        message,
      },
      emailJSConfig.userId
    );
    return { provider: 'emailjs' };
  }

  const err = new Error('NO_MAIL_PROVIDER_CONFIGURED');
  err.code = 'NO_MAIL_PROVIDER_CONFIGURED';
  throw err;
}
