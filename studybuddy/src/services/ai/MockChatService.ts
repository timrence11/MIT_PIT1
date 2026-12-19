import { ChatContext, Message } from '../../types';
import { ChatService } from './ChatService';

/** Placeholder used until the real model is integrated. Returns canned replies. */
export class MockChatService implements ChatService {
  readonly name = 'Mock service (no model connected)';
  readonly isModelConnected = false;

  async sendMessage(history: Message[], context: ChatContext): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 700));
    const last = history[history.length - 1]?.text ?? '';
    const noteCount = context.notes.length;
    return (
      `(Placeholder reply) You asked: "${last}".\n\n` +
      `The AI model is not connected yet. Once it is, I'll explain concepts, ` +
      `quiz you, and summarize your notes. You currently have ${noteCount} saved note${noteCount === 1 ? '' : 's'}.`
    );
  }
}
