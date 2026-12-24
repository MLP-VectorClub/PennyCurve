import { env } from '../env.js';

/** GET a JSON API with the bot's user agent. Only a 200 is accepted, anything else throws. */
export const getJson = async (url: string | URL): Promise<unknown> => {
  const response = await fetch(url, {
    headers: {
      accept: 'application/json',
      'user-agent': env.UA_STRING,
    },
  });
  if (response.status !== 200) throw new Error(`Request failed with status code ${response.status}: ${url}`);

  return response.json();
};
