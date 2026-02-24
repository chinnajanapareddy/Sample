const axios = require('axios');

const aiClient = axios.create({
  baseURL: process.env.AI_SERVICE_URL || 'http://localhost:8000',
  timeout: 10000
});

const getAnalysis = async (student) => {
  try {
    const { data } = await aiClient.post('/analyze', { student });
    return data;
  } catch (error) {
    return {
      roadmap: ['Focus on fundamentals and revise weekly.'],
      strategy: 'Follow Pomodoro with daily practice tests.',
      weakPatterns: []
    };
  }
};

module.exports = { getAnalysis, aiClient };
