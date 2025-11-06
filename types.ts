
export type MessageSender = 'user' | 'bot';

export interface ChatMessage {
  id: string;
  text: string;
  sender: MessageSender;
}
