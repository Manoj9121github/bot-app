const chatData = [
  {
    id: "mood",
    question: "Hey there! How are you feeling today?",
    description: "Your mood helps me customize our chat.",
    options: ["Happy 😀", "Sad 😞", "Neutral 😐"],
    next: {
      "Happy 😀": "happy_followup",
      "Sad 😞": "sad_followup",
      "Neutral 😐": "neutral_followup"
    }
  },

  // Happy branch
  {
    id: "happy_followup",
    question: "That's awesome! What made you happy today?",
    options: ["Good news at work", "Time with friends", "Just feeling great"],
    next: {
      "Good news at work": "happy_activity",
      "Time with friends": "happy_activity",
      "Just feeling great": "happy_activity"
    }
  },
  {
    id: "happy_activity",
    question: "Want to keep the positive energy going?",
    options: ["Share a fun fact", "Tell a quick joke", "No, I'm good"],
    next: {
      "Share a fun fact": "end",
      "Tell a quick joke": "end",
      "No, I'm good": "end"
    }
  },

  // Sad branch
  {
    id: "sad_followup",
    question: "I'm here for you. Want to talk about it?",
    options: ["Yes, I need to vent", "Not really", "Distract me instead"],
    next: {
      "Yes, I need to vent": "sad_activity",
      "Not really": "sad_activity",
      "Distract me instead": "sad_activity"
    }
  },
  {
    id: "sad_activity",
    question: "What would help right now?",
    options: ["A motivational quote", "A calming tip", "Something funny"],
    next: {
      "A motivational quote": "end",
      "A calming tip": "end",
      "Something funny": "end"
    }
  },

  // Neutral branch
  {
    id: "neutral_followup",
    question: "Alright, should we spice things up a bit?",
    options: ["Yes, surprise me", "Let's do something productive", "I'm fine as is"],
    next: {
      "Yes, surprise me": "neutral_activity",
      "Let's do something productive": "neutral_activity",
      "I'm fine as is": "neutral_activity"
    }
  },
  {
    id: "neutral_activity",
    question: "Pick one to make today interesting:",
    options: ["Learn a quick tip", "Play a mini game", "Hear random trivia"],
    next: {
      "Learn a quick tip": "end",
      "Play a mini game": "end",
      "Hear random trivia": "end"
    }
  },

  // Final node
  {
    id: "end",
    question: "Thanks for chatting! Should I save your mood for later?",
    options: ["Yes", "No"],
    next: null
  }
];

export default chatData;
