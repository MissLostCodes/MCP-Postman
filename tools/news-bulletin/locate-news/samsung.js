/**
 * Function to retrieve articles mentioning Samsung within a specified date range.
 *
 * @param {Object} args - Arguments for the article retrieval.
 * @param {string} args.from - The start date for the articles (format: YYYY-MM-DD).
 * @param {string} args.to - The end date for the articles (format: YYYY-MM-DD).
 * @param {string} [args.sortBy="publishedAt"] - The field to sort the articles by.
 * @returns {Promise<Object>} - The result of the article retrieval.
 */
const executeFunction = async ({ from, to, sortBy = 'publishedAt' }) => {
  const baseUrl = 'https://newsapi.org';
  const apiKey = process.env.NEWS_BULLETIN_API_KEY;
  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/v2/everything`);
    url.searchParams.append('q', 'samsung');
    url.searchParams.append('from', from);
    url.searchParams.append('to', to);
    url.searchParams.append('sortBy', sortBy);
    url.searchParams.append('apiKey', apiKey);

    // Perform the fetch request
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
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
    console.error('Error retrieving articles:', error);
    return {
      error: `An error occurred while retrieving articles: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for retrieving articles mentioning Samsung.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'retrieve_samsung_articles',
      description: 'Retrieve articles mentioning Samsung within a specified date range.',
      parameters: {
        type: 'object',
        properties: {
          from: {
            type: 'string',
            description: 'The start date for the articles (format: YYYY-MM-DD).'
          },
          to: {
            type: 'string',
            description: 'The end date for the articles (format: YYYY-MM-DD).'
          },
          sortBy: {
            type: 'string',
            description: 'The field to sort the articles by.'
          }
        },
        required: ['from', 'to']
      }
    }
  }
};

export { apiTool };