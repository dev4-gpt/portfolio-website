const ENDPOINT = 'https://api.web3forms.com/submit';
const FAILED = 'Your message could not be sent. Please reach me on LinkedIn instead.';

// The Web3Forms access key is designed to be public: it only lets a form email its owner.
export async function sendContactMessage(
  form,
  { accessKey = process.env.REACT_APP_WEB3FORMS_KEY, fetchFn = window.fetch.bind(window) } = {},
) {
  if (!accessKey) {
    console.error('Contact form: REACT_APP_WEB3FORMS_KEY is not set in this build.');
    throw new Error(FAILED);
  }

  let response;
  let result;
  try {
    response = await fetchFn(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...form,
        access_key: accessKey,
        subject: `Portfolio message from ${form.name}`,
      }),
    });
    result = await response.json();
  } catch (error) {
    console.error('Contact form request failed', error);
    throw new Error(FAILED);
  }

  if (!response.ok || !result.success) {
    console.error('Web3Forms rejected the message', response.status, result.message);
    throw new Error(FAILED);
  }
}
