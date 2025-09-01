/**
 * Function to retrieve top headlines of a specific country using the News API.
 *
 * @param {Object} args - Arguments for the request.
 * @param {string} args.country - The country code for which to retrieve headlines (e.g., 'in' for India).
 * @returns {Promise<Object>} - The result of the top headlines request.
 */
const executeFunction = async ({ country }) => {
  const baseUrl = 'https://newsapi.org';
  const apiKey = process.env.NEWS_BULLETIN_API_KEY;
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v2/top-headlines`);
    url.searchParams.append('country', country);
    url.searchParams.append('apiKey', apiKey);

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
    console.error('Error retrieving top headlines:', error);
    return {
      error: `An error occurred while retrieving top headlines: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving top headlines from the News API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_top_headlines',
      description: 'Retrieve top headlines of a specific country.',
      parameters: {
        type: 'object',
        properties: {
          country: {
            type: 'string',
            description: 'The country code for which to retrieve headlines (e.g., "in" for India).'
          }
        },
        required: ['country']
      }
    }
  }
};

export { apiTool };