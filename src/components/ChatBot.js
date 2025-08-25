import { useEffect, useRef, useState } from "react";
import chatData from "../Chatdata";

export default function ChatBot() {
  const [currentId, setCurrentId] = useState("mood");
  const [answers, setAnswers] = useState(() => {
    const saved = localStorage.getItem("chatAnswers");
    return saved ? JSON.parse(saved) : {};
  });

  const [finished, setFinished] = useState(false);
  const chatEndRef = useRef(null);

  const currentNode = chatData.find((q) => q.id === currentId);
  const totalSteps = chatData.length;
  const completedSteps = Object.keys(answers).length;

  useEffect(() => {
    localStorage.setItem("chatAnswers", JSON.stringify(answers));
  }, [answers]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentId, finished]);

  const handleSelect = (option) => {
    const newAnswers = { ...answers, [currentNode.id]: option };
    setAnswers(newAnswers);
    const nextId = currentNode.next ? currentNode.next[option] : null;

    if (nextId) {
      setCurrentId(nextId);
    } else {
      setFinished(true);
    }
  };

  const restartChat = () => {
    setAnswers({});
    localStorage.removeItem("chatAnswers");
    setCurrentId("mood");
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="max-w-md w-full mx-auto p-6 bg-white rounded-xl shadow-xl space-y-4">
        <h2 className="text-2xl font-bold text-center">
          Conversation Finished
        </h2>
        <button
          className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600"
          onClick={restartChat}
        >
          Restart Chat
        </button>
        <button
          className="w-full bg-gray-200 text-gray-800 p-3 rounded-lg hover:bg-gray-300"
          onClick={() => console.log("Chat Responses:", answers)}
        >
          View Responses (Console)
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md w-full mx-auto p-6 bg-white rounded-xl shadow-xl">
      <div className="mb-4 text-sm text-gray-500">
        Step {completedSteps + 1} of {totalSteps}
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-blue-100 p-3 rounded-lg">
          <p className="font-medium">{currentNode.question}</p>
          {currentNode.description && (
            <p className="text-gray-600 text-sm">{currentNode.description}</p>
          )}
        </div>

        <form className="space-y-3">
          {currentNode.options.map((opt) => (
            <label
              key={opt}
              className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-100 transition"
            >
              <input
                type="radio"
                name={`step-${currentNode.id}`}
                className="mr-3"
                checked={answers[currentNode.id] === opt}
                onChange={() => handleSelect(opt)}
              />
              {opt}
            </label>
          ))}
        </form>
      </div>

      <button
        className="w-full bg-gray-200 text-gray-800 p-3 rounded-lg hover:bg-gray-300"
        onClick={() => console.log("Chat Responses:", answers)}
      >
        View Responses (Console)
      </button>

      <div ref={chatEndRef}></div>
    </div>
  );
}
