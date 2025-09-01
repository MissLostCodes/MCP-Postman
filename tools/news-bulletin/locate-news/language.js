/**
 * Function to retrieve news headlines based on a specified language.
 *
 * @param {Object} args - Arguments for the news retrieval.
 * @param {string} args.language - The language code for the news headlines (e.g., 'es' for Spanish).
 * @returns {Promise<Object>} - The result of the news headlines retrieval.
 */
const executeFunction = async ({ language }) => {
  const baseUrl = 'https://newsapi.org';
  const apiKey = process.env.NEWS_BULLETIN_API_KEY;
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v2/top-headlines/sources`);
    url.searchParams.append('apiKey', apiKey);
    url.searchParams.append('Language', language);

    // Perform the fetch request
    const response = await fetch(url.toString(), {
      method: 'GET'
    });

    // Check if the response was successful
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    // Parse and return the response data
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error retrieving news headlines:', error);
    return {
      error: `An error occurred while retrieving news headlines: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving news headlines based on language.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_news_by_language',
      description: 'Retrieve news headlines based on a specified language.',
      parameters: {
        type: 'object',
        properties: {
          language: {
            type: 'string',
            description: 'The language code for the news headlines (e.g., "es" for Spanish).'
          }
        },
        required: ['language']
      }
    }
  }
};

export { apiTool };