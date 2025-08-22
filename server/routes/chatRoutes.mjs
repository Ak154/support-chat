import express from 'express';
import { createConversation, getConversationHistory } from '../controllers/chatControllers.mjs';

const router = express.Router();

router.post('/', createConversation);
router.get('/:chatId', getConversationHistory);

export default router;