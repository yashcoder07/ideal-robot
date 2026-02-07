import axios from 'axios';

class WebSearch {
  async search(query) {
    try {
      // Using DuckDuckGo API as a free alternative
      const response = await axios.get('https://api.duckduckgo.com/', {
        params: {
          q: query,
          format: 'json',
          no_redirect: 1,
          no_html: 1
        },
        timeout: 5000
      });

      const results = [];
      
      if (response.data.RelatedTopics && response.data.RelatedTopics.length > 0) {
        response.data.RelatedTopics.slice(0, 5).forEach(topic => {
          if (topic.Text) {
            results.push({
              title: topic.FirstURL || 'Related Topic',
              description: topic.Text.substring(0, 200)
            });
          }
        });
      }

      if (response.data.AbstractText) {
        results.unshift({
          title: 'Summary',
          description: response.data.AbstractText
        });
      }

      return {
        success: true,
        query,
        results: results.length > 0 ? results : [{ title: 'No results', description: 'No relevant information found' }]
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        query
      };
    }
  }
}

export default WebSearch;
