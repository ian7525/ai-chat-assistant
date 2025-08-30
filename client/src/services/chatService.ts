
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/chat';

export const sendMessage = async (message: string, conversationHistory: any[]) => {
  try {
    const response = await axios.post(`${API_URL}/send`, { message, conversationHistory });
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};
