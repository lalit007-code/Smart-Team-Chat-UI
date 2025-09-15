import React, { useState } from "react";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import NewChat from "./components/NewChat";
import { mockChatThreads } from "./data/mockData";

type Screen = "chatList" | "chatWindow" | "newChat";

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("chatList");
  const [selectedChatId, setSelectedChatId] = useState<string>("");

  const handleSelectChat = (chatId: string) => {
    setSelectedChatId(chatId);
    setCurrentScreen("chatWindow");
  };

  const handleNewChat = () => {
    setCurrentScreen("newChat");
  };

  const handleCreateChat = (participantName: string) => {
    const newChatId = `new-${Date.now()}`;
    const newChat = {
      id: newChatId,
      name: participantName,
      messages: [
        {
          id: `${newChatId}-1`,
          sender: "You",
          content: `Hi ${participantName}! Great to connect with you.`,
          timestamp: "Just now",
          isOwn: true,
          avatar:
            "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150",
        },
      ],
      participants: [participantName, "You"],
    };

    mockChatThreads[newChatId] = newChat;

    setSelectedChatId(newChatId);
    setCurrentScreen("chatWindow");
  };

  const handleBack = () => {
    setCurrentScreen("chatList");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto bg-white shadow-lg">
        <div className="flex h-screen">
          <div className="hidden lg:block w-1/3 border-r border-gray-200">
            <ChatList
              onSelectChat={handleSelectChat}
              onNewChat={handleNewChat}
            />
          </div>

          <div className="flex-1 lg:w-2/3">
            {currentScreen === "chatList" && (
              <div className="lg:hidden">
                <ChatList
                  onSelectChat={handleSelectChat}
                  onNewChat={handleNewChat}
                />
              </div>
            )}

            {currentScreen === "chatWindow" && (
              <ChatWindow chatId={selectedChatId} onBack={handleBack} />
            )}

            {currentScreen === "newChat" && (
              <NewChat onBack={handleBack} onCreateChat={handleCreateChat} />
            )}

            {currentScreen === "chatList" && (
              <div className="hidden lg:flex items-center justify-center h-full bg-gray-50">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="w-8 h-8 bg-gray-400 rounded-full"></div>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Welcome to Smart Team Chat
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Select a conversation to start chatting
                  </p>
                  <button
                    onClick={handleNewChat}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Start New Chat
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
