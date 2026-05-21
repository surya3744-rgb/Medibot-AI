import { asyncHandler } from '../utils/asyncHandler.js';
import { detectDangerousQuery, isMedicalQuery } from '../utils/queryFilters.js';
import { notifyAdminAboutFlaggedQuery } from '../utils/adminNotifier.js';
import { askGrokMedicalAssistant } from '../services/grokService.js';
import { createChatHistory, listChatHistoryByUser } from '../models/chatModel.js';
import { createFlaggedQuery } from '../models/flaggedQueryModel.js';

const dangerousMessage = 'This query may involve harmful medical activity. Please contact a licensed medical professional or emergency services if you are in immediate danger.';

export const chatWithAI = asyncHandler(async (req, res) => {
  const { message } = req.body;
  const userId = req.user?.id || null;
  const dangerousRule = detectDangerousQuery(message);

  if (dangerousRule) {
    try {
      await createFlaggedQuery({
        userId,
        queryText: message,
        riskLevel: dangerousRule.riskLevel,
        detectedKeyword: dangerousRule.keyword,
      });
    } catch (dbError) {
      console.error('Failed to log flagged query:', dbError.message);
    }

    try {
      await notifyAdminAboutFlaggedQuery({
        userId,
        queryText: message,
        riskLevel: dangerousRule.riskLevel,
        detectedKeyword: dangerousRule.keyword,
      });
    } catch (notifyError) {
      console.error('Failed to notify admin:', notifyError.message);
    }

    return res.status(403).json({ message: dangerousMessage });
  }

  if (!isMedicalQuery(message)) {
    return res.status(400).json({ message: 'Only healthcare-related queries are allowed.' });
  }

  const aiResponse = await askGrokMedicalAssistant(message);

  if (userId) {
    try {
      await createChatHistory({ userId, message, aiResponse });
    } catch (dbError) {
      console.error('Failed to save chat history:', dbError.message);
    }
  }

  return res.json({ message: 'AI response generated', aiResponse });
});

export const getMyChatHistory = asyncHandler(async (req, res) => {
  const chats = await listChatHistoryByUser(req.user.id);
  return res.json({ chats });
});
