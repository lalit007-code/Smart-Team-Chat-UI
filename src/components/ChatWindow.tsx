import React, { useState } from "react";
import { ArrowLeft, Send, Bot, Sparkles, MoreVertical } from "lucide-react";
import { mockChatThreads } from "../data/mockData";
import { Message } from "../types/chat";

interface ChatWindowProps {
  chatId: string;
  onBack: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ chatId, onBack }) => {
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [smartReplies, setSmartReplies] = useState<string[]>([]);

  // Get the current chat thread based on chatId
  const currentChat = mockChatThreads[chatId] || mockChatThreads["1"];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      //  sending message in future api calling
      setMessage("");
      setIsTyping(true);
      setTimeout(() => setIsTyping(false), 2000);
    }
  };

  const handleSummarizeThread = () => {
    setShowSummary(true);
    setTimeout(() => setShowSummary(false), 5000);
  };

  //mock smart reply
  const handleSmartReply = () => {
    const replies = [
      "That sounds great! Let's move forward with this approach.",
      "I agree with your assessment. When can we schedule the next meeting?",
      "Thanks for the update! I'll review the documents and get back to you.",
      "Perfect! I'll coordinate with the team and update everyone on progress.",
      "Great work! This aligns perfectly with our project goals.",
    ];
    setSmartReplies(replies);
    setTimeout(() => setSmartReplies([]), 8000);
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
            >
              <ArrowLeft size={20} />
            </button>
            <img
              src={currentChat.messages[0]?.avatar}
              alt={currentChat.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h2 className="font-semibold text-gray-900">
                {currentChat.name}
              </h2>
              <p className="text-sm text-gray-500">
                {currentChat.participants.length} participants
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleSummarizeThread}
              className="flex items-center space-x-1 px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
            >
              <Bot size={16} />
              <span className="text-sm font-medium">Summarize Thread</span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* AI Summary Banner */}
      {showSummary && (
        <div className="px-4 py-3 bg-purple-50 border-b border-purple-200">
          <div className="flex items-start space-x-2">
            <Bot className="text-purple-600 mt-0.5" size={16} />
            <div>
              <h4 className="text-sm font-medium text-purple-800 mb-1">
                AI Thread Summary
              </h4>
              <p className="text-sm text-purple-700">
                {getSummaryForChat(chatId)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {currentChat.messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isTyping && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
            <div className="bg-gray-100 rounded-lg px-4 py-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Smart Replies */}
      {smartReplies.length > 0 && (
        <div className="px-4 py-3 bg-green-50 border-t border-green-200">
          <div className="flex items-center space-x-2 mb-2">
            <Sparkles className="text-green-600" size={16} />
            <h4 className="text-sm font-medium text-green-800">
              Smart Reply Suggestions
            </h4>
          </div>
          <div className="space-y-2">
            {smartReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => setMessage(reply)}
                className="block w-full text-left px-3 py-2 text-sm text-green-700 bg-white rounded-lg border border-green-200 hover:bg-green-50 transition-colors"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message Input */}
      <div className="px-4 py-3 border-t border-gray-200 bg-white">
        <div className="flex items-center space-x-2 mb-2">
          <button
            onClick={handleSmartReply}
            className="flex items-center space-x-1 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
          >
            <Sparkles size={16} />
            <span className="text-sm font-medium">Smart Reply Suggestion</span>
          </button>
        </div>

        <form
          onSubmit={handleSendMessage}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={!message.trim()}
            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

// Helper function to get chat-specific summaries
const getSummaryForChat = (chatId: string): string => {
  const summaries: { [key: string]: string } = {
    "1": "The team is discussing positive feedback on new designs, accessibility improvements showing good analytics results, and planning a stakeholder demo for next week (Tuesday/Wednesday).",
    "2": "Marketing team celebrating Q4 campaign success with 25% above target engagement. Planning campaign review meeting to analyze personalized email sequence performance.",
    "3": "One-on-one discussion about design feedback implementation. Sarah is working on updated mockups based on user flow improvements.",
    "4": "Design review session covering color palette refinements, typography hierarchy improvements, and stakeholder presentation preparation.",
    "5": "Development team reporting API integration completion, performance improvements (40% faster load times), and planning next sprint priorities.",
    "6": "Client relations update on successful proposal acceptance and project scope approval. Thursday meeting scheduled for timeline discussion.",
    "7": "Budget discussion focusing on resource allocation questions and potential reallocation for marketing initiatives.",
    "8": "Product launch coordination with all departments confirming readiness. Marketing materials finalized and PR campaign prepared.",
  };

  return summaries[chatId] || "Recent conversation summary not available.";
};

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  if (message.isOwn) {
    return (
      <div className="flex justify-end">
        <div className="max-w-xs lg:max-w-md">
          <div className="bg-blue-600 text-white rounded-lg px-4 py-2">
            <p className="text-sm">{message.content}</p>
          </div>
          <p className="text-xs text-gray-500 mt-1 text-right">
            {message.timestamp}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start space-x-2">
      <img
        src={message.avatar}
        alt={message.sender}
        className="w-8 h-8 rounded-full object-cover mt-1"
      />
      <div className="max-w-xs lg:max-w-md">
        <div className="bg-gray-100 rounded-lg px-4 py-2">
          <p className="text-xs text-gray-600 font-medium mb-1">
            {message.sender}
          </p>
          <p className="text-sm text-gray-900">{message.content}</p>
        </div>
        <p className="text-xs text-gray-500 mt-1">{message.timestamp}</p>
      </div>
    </div>
  );
};

export default ChatWindow;
