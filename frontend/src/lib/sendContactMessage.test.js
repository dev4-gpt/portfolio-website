import { sendContactMessage } from './sendContactMessage';

const form = { name: 'Ada', email: 'ada@example.com', project: 'Compiler', message: 'Hello' };
const reply = (status, body) =>
  jest.fn().mockResolvedValue({ ok: status < 400, status, json: () => Promise.resolve(body) });

test('posts the form and the access key to Web3Forms', async () => {
  const fetchFn = reply(200, { success: true });

  await sendContactMessage(form, { accessKey: 'test-key', fetchFn });

  const [url, options] = fetchFn.mock.calls[0];
  expect(url).toBe('https://api.web3forms.com/submit');
  expect(options.method).toBe('POST');
  expect(JSON.parse(options.body)).toEqual({
    ...form,
    access_key: 'test-key',
    subject: 'Portfolio message from Ada',
  });
});

test('fails without calling Web3Forms when the access key is missing', async () => {
  const fetchFn = jest.fn();

  await expect(sendContactMessage(form, { accessKey: '', fetchFn })).rejects.toThrow('LinkedIn');
  expect(fetchFn).not.toHaveBeenCalled();
});

test('fails when Web3Forms rejects the submission', async () => {
  const fetchFn = reply(200, { success: false, message: 'Invalid access key' });

  await expect(sendContactMessage(form, { accessKey: 'bad', fetchFn })).rejects.toThrow('LinkedIn');
});

test('fails when the network is down', async () => {
  const fetchFn = jest.fn().mockRejectedValue(new TypeError('offline'));

  await expect(sendContactMessage(form, { accessKey: 'test-key', fetchFn })).rejects.toThrow('LinkedIn');
});
