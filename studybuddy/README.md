# StudyBuddy (framework build)

Expo / React Native app shell for a student study chatbot. **No ML model is integrated yet.**
Chat replies come from `MockChatService`.

## Run
```bash
npm install
npx expo install --fix   # aligns package versions with your Expo SDK
npx expo start           # scan the QR code with Expo Go
```

## Structure
```
App.tsx                      app entry, providers
src/navigation/              bottom tabs: Chat, Notes, Quiz, Settings
src/screens/                 ChatScreen, NotesScreen, QuizScreen (sample data), SettingsScreen
src/context/ChatContext.tsx  chat state + persistence (AsyncStorage)
src/services/storage.ts      JSON helpers around AsyncStorage
src/services/ai/             <-- model integration seam
src/components/              MessageBubble
src/theme/                   colors, spacing
```

## Integrating the model later
1. Implement `ChatService` (`src/services/ai/ChatService.ts`), e.g. `OnDeviceChatService` (quantized
   Qwen2.5-3B via a native runtime) and/or `ServerChatService` (HTTPS call to a hosted model).
2. Export your implementation from `src/services/ai/index.ts` in place of `MockChatService`.
3. `sendMessage` already receives the full chat history and the user's saved notes (`ChatContext`),
   which is the hook for retrieval (RAG).
4. Replace the sample questions in `QuizScreen` with generated quizzes.
