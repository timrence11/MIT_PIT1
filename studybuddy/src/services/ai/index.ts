import { ChatService } from './ChatService';
import { MockChatService } from './MockChatService';

// TODO (model integration): replace with an on-device or server-backed ChatService.
export const chatService: ChatService = new MockChatService();
