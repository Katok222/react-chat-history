function MessageHistory({ list = [] }) {
  if (list.length === 0) {
    return null;
  }

  return (
    <div className="chat-history">
      {list.map((item) => {
        let messageClass = '';

        switch (item.type) {
          case 'message':
            messageClass = 'message-own';
            break;
          case 'response':
            messageClass = 'message-response';
            break;
          case 'typing':
            messageClass = 'message-typing';
            break;
          default:
            return null;
        }

        return (
          <div
            key={item.id}
            className={`message-item ${messageClass}`}
          >
            <div className="message-header">
              <span className="message-author">
                {item.from.name}
              </span>

              <span className="message-time">
                {item.time}
              </span>
            </div>

            {item.type === 'typing' ? (
              <div className="typing-indicator">
                <span>печатает...</span>

                <div className="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            ) : (
              <div className="message-bubble">
                {item.text}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default MessageHistory;