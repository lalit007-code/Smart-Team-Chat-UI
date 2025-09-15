import React, { useState } from "react";
import { ArrowLeft, Bot, Users, MessageCircle } from "lucide-react";

interface NewChatProps {
  onBack: () => void;
  onCreateChat: (participantName: string) => void;
}

const NewChat: React.FC<NewChatProps> = ({ onBack, onCreateChat }) => {
  const [participantName, setParticipantName] = useState("");
  const [icebreaker, setIcebreaker] = useState("");
  const [showIcebreaker, setShowIcebreaker] = useState(false);

  const generateIcebreaker = () => {
    const icebreakers = [
      "Hi! I hope you're having a great day. I wanted to reach out about the upcoming project collaboration.",
      "Hello! I've been looking forward to working together on this. How has your week been going?",
      "Hi there! I saw your recent work on the design system and was really impressed. Would love to chat about it!",
      "Hello! I'm excited about the possibility of collaborating. When would be a good time to connect?",
      "Hi! I've heard great things about your expertise in this area. Would you be open to discussing the project requirements?",
    ];

    const randomIcebreaker =
      icebreakers[Math.floor(Math.random() * icebreakers.length)];
    setIcebreaker(randomIcebreaker);
    setShowIcebreaker(true);
  };

  const handleCreateChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (participantName.trim()) {
      onCreateChat(participantName);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 bg-white">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">New Chat</h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8">
        <div className="max-w-md mx-auto">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">
            Start a New Conversation
          </h3>
          <p className="text-gray-600 text-center mb-8">
            Enter a participant's name to begin a new chat conversation.
          </p>

          {/* Form */}
          <form onSubmit={handleCreateChat} className="space-y-6">
            <div>
              <label
                htmlFor="participant"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Participant Name
              </label>
              <div className="relative">
                <Users
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  id="participant"
                  type="text"
                  value={participantName}
                  onChange={(e) => setParticipantName(e.target.value)}
                  placeholder="Enter participant's name..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* AI Icebreaker Section */}
            <div className="space-y-4">
              <button
                type="button"
                onClick={generateIcebreaker}
                className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors border border-purple-200"
              >
                <Bot size={20} />
                <span className="font-medium">Generate Icebreaker</span>
              </button>

              {showIcebreaker && (
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-start space-x-2 mb-3">
                    <Bot className="text-purple-600 mt-0.5" size={16} />
                    <h4 className="text-sm font-medium text-purple-800">
                      AI-Generated Icebreaker
                    </h4>
                  </div>
                  <p className="text-sm text-purple-700 mb-3">{icebreaker}</p>
                  <button
                    type="button"
                    onClick={async () => {
                      await navigator.clipboard.writeText(icebreaker);
                    }}
                    className="text-xs text-purple-600 hover:text-purple-800 font-medium"
                  >
                    Copy to clipboard
                  </button>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!participantName.trim()}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                Start Chat
              </button>
            </div>
          </form>

          {/* Tips */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">
              💡 Tips for great conversations
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>
                • Use AI-generated icebreakers to start engaging conversations
              </li>
              <li>• Be clear and specific about your collaboration goals</li>
              <li>• Ask open-ended questions to encourage dialogue</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewChat;
