/**
 * Function to retrieve articles related to Bitcoin from the News API.
 *
 * @param {Object} args - Arguments for the request.
 * @param {string} args.apiKey - The API key for authenticating requests.
 * @returns {Promise<Object>} - The result of the articles retrieval.
 */
const executeFunction = async ({ apiKey }) => {
  const baseUrl = 'https://newsapi.org';
  const api_key = ''; // will be provided by the user
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v2/everything`);
    url.searchParams.append('q', 'bitcoin');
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
    console.error('Error retrieving articles related to Bitcoin:', error);
    return {
      error: `An error occurred while retrieving articles: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving Bitcoin-related articles from the News API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'retrieve_bitcoin_articles',
      description: 'Retrieve articles related to Bitcoin from the News API.',
      parameters: {
        type: 'object',
        properties: {
          apiKey: {
            type: 'string',
            description: 'The API key for authenticating requests.'
          }
        },
        required: ['apiKey']
      }
    }
  }
};

export { apiTool };