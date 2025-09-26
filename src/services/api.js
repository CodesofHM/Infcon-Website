const API_BASE_URL = 'https://tinefon-api.synoventum.site';

export const fetchContentData = async () => {
  try {
    // Create a timeout promise
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Request timeout')), 5000); // 5 second timeout
    });

    // Create the fetch promise
    const fetchPromise = fetch(`${API_BASE_URL}/v1/content`, {
      method: 'GET',
      headers: {
        'accept': 'application/json',
      },
    });

    // Race between fetch and timeout
    const response = await Promise.race([fetchPromise, timeoutPromise]);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching content data:', error);
    throw error;
  }
};

// Helper function to get content by type
export const getContentByType = (data, type) => {
  if (!data || !data.data) return '';
  const item = data.data.find(item => item.type === type);
  return item ? item.content : '';
}; 