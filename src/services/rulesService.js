// src/services/rulesService.js

// This is a placeholder for a secure backend service (e.g., a cloud function)
// that would interact with the OpenAI API.
// To avoid exposing the API key on the client-side, the app should
// make a request to this backend service, which then makes the request to OpenAI.

const predefinedResponses = {
  "Che cos'è un'ostruzione inamovibile?": "Un'ostruzione inamovibile è qualsiasi ostacolo artificiale che non può essere spostato senza uno sforzo irragionevole o senza danneggiare l'ostruzione o il campo. Esempi comuni includono strade, sentieri, irrigatori e panchine.",
  "Cosa succede se la mia palla finisce in un'area di penalità?": "Se la tua palla finisce in un'area di penalità, hai diverse opzioni di droppaggio con un colpo di penalità. Puoi giocare la palla da dove si trova, droppare una palla entro due bastoni da dove è entrata nell'area di penalità, o tornare al punto del colpo precedente.",
  "Posso riparare i segni dei chiodi sulla linea del putt?": "Sì, secondo le regole moderne, puoi riparare quasi tutti i danni sul green, inclusi i segni dei chiodi, i danni causati da animali e i pitch mark.",
};

export const getRuleExplanation = async (question) => {
  console.log(`Simulating a secure API call for the question: "${question}"`);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // In a real application, this function would make a fetch request to your secure backend.
  // The backend would then call the OpenAI API with your private key.

  const response = predefinedResponses[question.trim()];

  if (response) {
    return {
      success: true,
      explanation: response,
    };
  } else {
    return {
      success: true, // Simulate a successful API call
      explanation: "Questa è una versione dimostrativa con risposte predefinite. In una versione completa, una AI risponderebbe a questa domanda.",
    };
  }
};
