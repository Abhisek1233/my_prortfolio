const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_KEY = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY;

export function getMailProviderStatus() {
  const hasWeb3Forms =
    Boolean(WEB3FORMS_KEY) &&
    !WEB3FORMS_KEY.includes('your_web3forms') &&
    !WEB3FORMS_KEY.includes('your_access_key');

  return { hasWeb3Forms, configured: hasWeb3Forms };
}

/**
 * Sends a portfolio message directly to your inbox via Web3Forms.
 * Requires REACT_APP_WEB3FORMS_ACCESS_KEY in .env / Vercel Environment Variables.
 */
export async function sendPortfolioEmail({ name, email, subject, message }) {
  const { hasWeb3Forms } = getMailProviderStatus();

  if (!hasWeb3Forms) {
    const err = new Error('WEB3FORMS_NOT_CONFIGURED');
    err.code = 'WEB3FORMS_NOT_CONFIGURED';
    throw err;
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY.trim(),
      name,
      email,
      replyto: email,
      subject: subject || `Portfolio message from ${name}`,
      message,
      from_name: 'Abhisek Behera Portfolio',
    }),
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Web3Forms delivery failed');
  }

  return { provider: 'web3forms' };
}
