import { useState, useEffect } from 'react';
import { FiSend, FiX, FiMessageCircle } from 'react-icons/fi';
import { toast } from 'react-toastify';

export default function VendorMessagesPanel({ messages, onSendMessage, onClose }) {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [loading, setLoading] = useState(false);

  // Group messages by sender/conversation
  const conversations = messages?.reduce((acc, msg) => {
    const key = msg.senderId;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(msg);
    return acc;
  }, {}) || {};

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageText.trim() || !selectedConversation) return;

    setLoading(true);
    try {
      const msg = conversations[selectedConversation][0];
      await onSendMessage?.(msg.senderId, msg.requestId, messageText);
      setMessageText('');
      toast.success('Message sent!');
    } catch (error) {
      toast.error('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedConversation) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900">Messages</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            <FiX />
          </button>
        </div>

        {Object.keys(conversations).length > 0 ? (
          <div className="space-y-2">
            {Object.keys(conversations).map(senderId => {
              const msgs = conversations[senderId];
              const latestMsg = msgs[msgs.length - 1];
              const unreadCount = msgs.filter(m => !m.read).length;

              return (
                <button
                  key={senderId}
                  onClick={() => setSelectedConversation(senderId)}
                  className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-blue-50 transition"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{latestMsg.senderName}</p>
                      <p className="text-sm text-gray-600 truncate">{latestMsg.content}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(latestMsg.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    {unreadCount > 0 && (
                      <span className="bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <FiMessageCircle className="mx-auto text-4xl text-gray-300 mb-3" />
            <p className="text-gray-500">No messages yet</p>
          </div>
        )}
      </div>
    );
  }

  const msgs = conversations[selectedConversation] || [];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-96 flex flex-col">
      <div className="flex justify-between items-center mb-4 border-b pb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{msgs[0]?.senderName}</h3>
          <p className="text-xs text-gray-500">About Request #{msgs[0]?.requestId}</p>
        </div>
        <button
          onClick={() => setSelectedConversation(null)}
          className="text-gray-500 hover:text-gray-700 text-2xl"
        >
          <FiX />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-3">
        {msgs.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.senderId === localStorage.getItem('userId') ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                msg.senderId === localStorage.getItem('userId')
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p className="text-sm">{msg.content}</p>
              <p className={`text-xs mt-1 ${msg.senderId === localStorage.getItem('userId') ? 'text-blue-100' : 'text-gray-500'}`}>
                {new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="flex gap-2">
        <input
          type="text"
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading || !messageText.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition flex items-center gap-2"
        >
          <FiSend /> Send
        </button>
      </form>
    </div>
  );
}
