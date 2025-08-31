'use client';

function MessageBubble({ message, variant = 'chat' }) {
  const isUser = message.sender === 'user';

  if (variant === 'history') {
    const bubbleColor = isUser ? 'bg-[#5c4a93]' : 'bg-[#252525]';
    const dateTimeString = new Date(message.timestamp).toLocaleString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    return (
      <div className={`break-words whitespace-pre-wrap p-4 shadow-lg ${bubbleColor}`}>
        <div className="mb-2 flex justify-between text-xs text-gray-400">
          <span>{isUser ? 'You' : 'Bot'}</span>
          <span>{dateTimeString}</span>
        </div>
        <p className="text-gray-200">{message.text}</p>
      </div>
    );
  }

  const messageClasses = isUser
    ? 'self-end bg-[#5c4a93] text-white rounded-lg rounded-br-none'
    : 'self-start bg-[#252525] text-gray-200 rounded-lg rounded-bl-none';

  return (
    <div
      className={`relative max-w-[80%] shadow-lg break-words !px-4 !py-3 ${messageClasses}`}
    >
      {message.text}
    </div>
  );
}

export default MessageBubble;
