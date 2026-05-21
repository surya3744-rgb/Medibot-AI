import { formatMessageTime } from './formatters';

export const getInitialMessages = () => [
  {
    id: 'message-bot-welcome',
    sender: 'bot',
    text: 'Hello, I am MediBot AI. Tell me how you are feeling today, and I will guide you with the next step.',
    time: formatMessageTime(),
  },
];

export const createMessage = (id, sender, text) => ({
  id,
  sender,
  text,
  time: formatMessageTime(),
});

export const buildBotReply = (message) => {
  const normalized = message.toLowerCase();

  if (normalized.includes('fever')) {
    return 'For a mild fever, focus on rest, fluids, and monitoring your temperature. If it stays high, lasts more than two days, or comes with breathing trouble, please seek medical care.';
  }

  if (normalized.includes('appointment') || normalized.includes('book')) {
    return 'I can help you prepare for an appointment. Choose a preferred time, list your symptoms, and keep any recent medications or reports ready before booking.';
  }

  if (normalized.includes('headache')) {
    return 'Headaches can improve with hydration, rest, and reduced screen time. If the pain is sudden, severe, or paired with vision changes, please contact a clinician promptly.';
  }

  if (normalized.includes('hospital') || normalized.includes('nearby')) {
    return 'The Hospitals section highlights nearby care centers. If this feels urgent or symptoms are worsening quickly, please visit the closest emergency facility or call emergency services.';
  }

  if (normalized.includes('cough') || normalized.includes('cold')) {
    return 'For cough or cold symptoms, rest, warm fluids, and monitoring can help. Reach out to a doctor if you develop chest pain, shortness of breath, or symptoms that keep worsening.';
  }

  return 'I can help with common symptoms, reminders, appointment preparation, and nearby care guidance. Tell me what you are feeling and I will respond with the next best step.';
};
