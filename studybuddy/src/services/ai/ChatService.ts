import { ChatContext, Message } from '../../types';

/**
 * The single seam between the app and any language model.
 * Implement this interface later (on-device runtime, server API, or both)
 * and swap it in src/services/ai/index.ts. No UI code needs to change.
 */
export interface ChatService {
  /** Human-readable label shown in Settings. */
  readonly name: string;
  /** True once a real model is connected. */
  readonly isModelConnected: boolean;
  /** `history` already includes the newest user message as its last item. */
  sendMessage(history: Message[], context: ChatContext): Promise<string>;
}
