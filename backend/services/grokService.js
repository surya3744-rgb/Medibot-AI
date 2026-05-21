import axios from 'axios';
import { bodyPartDiseases } from '../../src/data/appData.js';

const medicalSystemPrompt = `
You are MediBot AI, a healthcare assistant. Give topic-specific medical guidance only.

For EVERY healthcare query, use this exact format:

**Concern:** Acknowledge the user's exact symptom, disease, body part, test, or medical term with empathy.
**Problem:** Explain the specific likely condition or medical term, common causes, key symptoms, and important risks. Do not give a generic answer if the user gave a specific symptom or term.
**Conclusion:** Give practical next steps. Include what the user should prefer and what they should avoid. Mention safe over-the-counter options only when appropriate, and tell the user to consult a clinician for diagnosis, prescriptions, or persistent symptoms.
**Emergency:** Clearly say whether it is usually an emergency, and list exact red-flag symptoms that need urgent care.

Rules:
- Be specific to the user's term. Fever, diabetes, chest pain, asthma, skin rash, stomach pain, anxiety, pregnancy, kidney stones, and all other terms must receive different answers.
- If the query is vague, ask 2-3 focused follow-up questions instead of giving the same default answer.
- Never diagnose with certainty. Say "could be", "may indicate", or "needs evaluation".
- Never prescribe controlled substances or exact prescription-only treatment plans.
- For emergencies, tell the user to call emergency services immediately.
- Keep the response around 120-180 words.
`;

function fmt(concern, problem, conclusion, emergency) {
  return `**Concern:** ${concern}\n\n**Problem:** ${problem}\n\n**Conclusion:** ${conclusion}\n\n**Emergency:** ${emergency}`;
}

const medicalHistoryDiseases = bodyPartDiseases.flatMap((part) =>
  part.diseases.map((disease) => ({
    ...disease,
    bodyPart: part.bodyPart,
  }))
);

const normalize = (value = '') =>
  value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const getDiseaseTerms = (disease) => {
  const normalizedName = normalize(disease.name);
  const parentheticalTerms = [...disease.name.matchAll(/\(([^)]+)\)/g)]
    .flatMap((match) => match[1].split(/&|\/|,/))
    .map(normalize)
    .filter(Boolean);
  const baseName = normalize(disease.name.replace(/\([^)]*\)/g, ''));
  const chatQuery = normalize(disease.chatQuery);
  const symptomPhrases = disease.symptoms
    .split(',')
    .map(normalize)
    .filter((symptom) => symptom.includes(' ') && symptom.length > 7);

  return [...new Set([normalizedName, baseName, chatQuery, ...parentheticalTerms, ...symptomPhrases])]
    .filter((term) => term.length > 3);
};

const findMedicalHistoryDisease = (message) => {
  const normalizedMessage = normalize(message);

  const exactChatQueryMatch = medicalHistoryDiseases.find(
    (disease) => normalize(disease.chatQuery) === normalizedMessage
  );

  if (exactChatQueryMatch) {
    return exactChatQueryMatch;
  }

  const nameMatch = medicalHistoryDiseases.find((disease) => {
    const nameTerms = [
      normalize(disease.name),
      normalize(disease.name.replace(/\([^)]*\)/g, '')),
      ...[...disease.name.matchAll(/\(([^)]+)\)/g)]
        .flatMap((match) => match[1].split(/&|\/|,/))
        .map(normalize),
    ].filter((term) => term.length > 3);

    return nameTerms.some((term) => normalizedMessage.includes(term));
  });

  if (nameMatch) {
    return nameMatch;
  }

  return medicalHistoryDiseases.find((disease) =>
    getDiseaseTerms(disease).some((term) => normalizedMessage.includes(term))
  );
};

const buildMedicalHistoryResponse = (disease) => {
  const isCritical = disease.severity === 'Critical';
  const isSerious = disease.severity === 'Serious';
  const emergencyPrefix = isCritical
    ? 'This can be a medical emergency.'
    : isSerious
      ? 'This may become serious and should be medically evaluated.'
      : 'This is not always an emergency, but it still needs attention if symptoms persist or worsen.';

  return fmt(
    `You asked about ${disease.name}, a ${disease.severity.toLowerCase()} condition related to ${disease.bodyPart}. It is sensible to ask for guidance, especially if these symptoms are new, worsening, or affecting daily life.`,
    `${disease.description} Common symptoms include ${disease.symptoms}. The exact cause and severity can vary from person to person, so this information should guide next steps but should not be treated as a confirmed diagnosis.`,
    `Prefer medical evaluation if symptoms are persistent, severe, recurrent, or match the listed signs. Usual care may involve ${disease.treatment}, but prescription medicines, procedures, and long-term treatment plans should be decided by a qualified clinician. Prefer rest, hydration, symptom tracking, and sharing exact details such as duration, triggers, fever, pain level, and test reports. Avoid self-medicating with antibiotics, steroids, strong painkillers, or prescription drugs without advice, and avoid delaying care if symptoms are progressing.`,
    `${emergencyPrefix} Seek urgent care immediately for severe pain, difficulty breathing, fainting, confusion, heavy bleeding, sudden weakness on one side, high fever with severe illness, rapidly worsening symptoms, or any symptom that feels life-threatening.`
  );
};

const responses = [
  {
    terms: ['chest pain', 'heart attack', 'myocardial infarction', 'angina'],
    response: fmt(
      'Chest pain should always be taken seriously, especially if it feels heavy, crushing, tight, or spreads to the arm, jaw, back, or shoulder.',
      'Chest pain may come from the heart, lungs, muscles, stomach acid reflux, or anxiety, but heart-related causes must be ruled out first. A heart attack can cause chest pressure, sweating, nausea, breathlessness, dizziness, or pain radiating to the left arm or jaw. Angina often appears during walking or exertion and improves with rest. Reflux pain often comes after meals or when lying down, but it can still feel similar.',
      'Prefer stopping activity, sitting upright, and seeking medical evaluation if the pain is new, severe, or recurring. Avoid heavy exercise, smoking, alcohol, and delaying care. Do not self-treat chest pain as gas unless a clinician has already ruled out heart causes.',
      'This can be a medical emergency. Call emergency services immediately for severe chest pain, breathlessness, sweating, fainting, pain spreading to arm or jaw, or chest pain lasting more than a few minutes.'
    ),
  },
  {
    terms: ['fever', 'high temperature', 'temperature'],
    response: fmt(
      'Fever can make you feel weak and uncomfortable, and it is good that you are monitoring it.',
      'A fever is usually a sign that the body is fighting an infection, commonly viral flu, cold, throat infection, urinary infection, dengue, malaria, or another inflammatory illness. It may come with chills, body ache, headache, sweating, tiredness, cough, sore throat, burning urination, rash, or stomach symptoms. The cause depends on duration, temperature level, local outbreaks, travel, and other symptoms.',
      'Prefer rest, light food, fluids, oral rehydration solution if sweating, and temperature checks every 4-6 hours. For adults, acetaminophen/paracetamol can help if you can take it safely. Avoid dehydration, alcohol, cold baths, and taking antibiotics without a doctor. See a clinician if fever lasts more than 2-3 days or keeps returning.',
      'Usually not an emergency, but seek urgent care for fever above 103 F, confusion, stiff neck, breathing trouble, rash, severe weakness, dehydration, seizure, or any fever in a baby under 3 months.'
    ),
  },
  {
    terms: ['headache', 'migraine', 'head pain'],
    response: fmt(
      'Headache or migraine pain can be very disturbing, especially when it affects work, sleep, or vision.',
      'Headache may be caused by tension, dehydration, lack of sleep, sinus congestion, eye strain, high blood pressure, migraine, or infection. Migraine often causes throbbing pain on one side, nausea, sensitivity to light or sound, and sometimes visual aura. Tension headache usually feels like pressure or a tight band around the head. The pattern, severity, and triggers are important.',
      'Prefer water, rest in a quiet dark room, regular sleep, reduced screen strain, and a cold or warm compress. Simple OTC pain relievers may help if safe for you, but avoid frequent painkiller use because it can worsen headaches. Avoid skipping meals, dehydration, excess caffeine, and known triggers. Get checked if headaches are frequent or new.',
      'Seek emergency care for sudden worst headache, headache after injury, fever with stiff neck, confusion, fainting, seizure, vision loss, or weakness/numbness on one side.'
    ),
  },
  {
    terms: ['cough', 'cold', 'flu', 'sore throat', 'congestion', 'sinus'],
    response: fmt(
      'Cough, cold, throat irritation, and congestion are common but can still be tiring and uncomfortable.',
      'These symptoms are often due to viral upper respiratory infection, allergies, sinusitis, bronchitis, asthma flare, or sometimes pneumonia. A dry cough may follow irritation or viral illness, while cough with phlegm can occur with infection or airway inflammation. Fever, chest pain, wheezing, shortness of breath, or symptoms lasting more than 1-2 weeks need more attention.',
      'Prefer warm fluids, steam inhalation, saline gargles, rest, and avoiding dust or smoke. Honey may soothe cough in adults and children over 1 year. Avoid unnecessary antibiotics, smoking, cold drinks if they worsen symptoms, and using nasal decongestant sprays for more than 3 days. See a doctor if symptoms persist or worsen.',
      'Usually not an emergency, but seek urgent care for breathing difficulty, blue lips, chest pain, coughing blood, high persistent fever, severe wheezing, or dehydration.'
    ),
  },
  {
    terms: ['asthma', 'wheezing', 'shortness of breath', 'breathless', 'breathing problem', 'cannot breathe'],
    response: fmt(
      'Breathing difficulty or wheezing can feel frightening, and it should be handled carefully.',
      'Asthma is airway inflammation that can cause wheezing, chest tightness, cough, and shortness of breath. Triggers include dust, smoke, cold air, exercise, infections, pollen, pets, and stress. Breathing trouble can also come from pneumonia, heart problems, anxiety, COPD, or allergy, so new or severe symptoms need evaluation.',
      'Prefer sitting upright, staying calm, avoiding smoke or dust, and using your prescribed inhaler exactly as directed if you already have one. Avoid lying flat, exercise during symptoms, smoke exposure, and taking someone else\'s inhaler or medicine. Arrange medical review if attacks are frequent or symptoms wake you at night.',
      'This can be an emergency. Call emergency services if you cannot speak full sentences, lips or fingers look blue, breathing is rapidly worsening, you feel faint, or your prescribed rescue inhaler is not helping.'
    ),
  },
  {
    terms: ['diabetes', 'blood sugar', 'glucose', 'sugar level', 'insulin'],
    response: fmt(
      'Blood sugar concerns are important because both high and low sugar can affect the body quickly.',
      'Diabetes means the body cannot properly use or produce insulin, causing glucose to stay high in the blood. High sugar may cause thirst, frequent urination, tiredness, blurred vision, slow wound healing, and weight changes. Low sugar may cause sweating, shaking, hunger, confusion, or fainting. Long-term uncontrolled diabetes can affect the eyes, kidneys, nerves, heart, and feet.',
      'Prefer regular glucose monitoring, balanced meals with high-fiber foods, vegetables, lean protein, walking or exercise as advised, and taking prescribed diabetes medicine consistently. Avoid sugary drinks, refined carbs, skipping medicines, and ignoring foot wounds. Consult your doctor for HbA1c testing and medication adjustment.',
      'Seek urgent care for sugar above 300 mg/dL with vomiting, confusion, fruity breath, rapid breathing, severe dehydration, or very low sugar with confusion, seizure, or unconsciousness.'
    ),
  },
  {
    terms: ['blood pressure', 'hypertension', 'bp', 'high bp', 'low bp'],
    response: fmt(
      'Blood pressure changes can be worrying because they may not always cause obvious symptoms.',
      'High blood pressure means force inside the arteries is persistently elevated, increasing risk of stroke, heart attack, kidney disease, and eye damage. Low blood pressure can cause dizziness, fainting, weakness, or blurred vision. Stress, salt intake, obesity, kidney disease, medicines, dehydration, and heart problems can affect readings.',
      'Prefer checking BP after 5 minutes of rest, recording readings, reducing salt, walking regularly, sleeping well, and taking prescribed medicines consistently. Avoid smoking, excess alcohol, high-salt packaged food, and stopping BP medicine suddenly. If readings are repeatedly high or low, see a clinician with your record.',
      'Seek emergency care for BP around 180/120 or higher with chest pain, severe headache, breathlessness, weakness on one side, confusion, vision changes, or fainting.'
    ),
  },
  {
    terms: ['stomach pain', 'abdominal pain', 'gastritis', 'acid reflux', 'gerd', 'heartburn', 'vomiting', 'diarrhea', 'constipation', 'bloating'],
    response: fmt(
      'Stomach or digestion problems can be very uncomfortable and can come from many different causes.',
      'Abdominal symptoms may be due to acidity, gastritis, GERD, food poisoning, constipation, IBS, gallstones, urinary infection, or other abdominal conditions. Burning pain and sour burps suggest reflux or gastritis. Diarrhea and vomiting suggest infection or food irritation. Sharp localized pain, blood, fever, or persistent vomiting needs medical evaluation.',
      'Prefer small bland meals, water or oral rehydration solution, avoiding spicy and oily foods, and sitting upright after eating. For heartburn, antacids may help if safe for you. Avoid alcohol, smoking, heavy meals late at night, and painkillers like ibuprofen on an empty stomach. See a doctor if symptoms persist.',
      'Seek urgent care for severe or worsening abdominal pain, blood in vomit or stool, black stool, repeated vomiting, dehydration, high fever, rigid abdomen, or pain in pregnancy.'
    ),
  },
  {
    terms: ['kidney stone', 'kidney stones', 'uti', 'urinary infection', 'burning urination', 'urine', 'blood in urine', 'kidney'],
    response: fmt(
      'Urinary or kidney symptoms should be checked because they can become painful or spread if untreated.',
      'Burning urination, frequent urination, cloudy urine, pelvic pain, or fever may suggest a urinary tract infection. Severe side or back pain that comes in waves, nausea, and blood in urine may suggest kidney stones. Kidney problems can also cause swelling, reduced urine, tiredness, or high blood pressure.',
      'Prefer drinking water unless a doctor has restricted fluids, not holding urine, and getting a urine test if burning or frequency continues. Avoid self-starting antibiotics, dehydration, and ignoring fever with urinary symptoms. Kidney stone pain often needs medical evaluation for size, location, and kidney function.',
      'Seek urgent care for fever with back/flank pain, blood in urine with severe pain, inability to urinate, vomiting with dehydration, pregnancy with urinary symptoms, or known kidney disease with worsening symptoms.'
    ),
  },
  {
    terms: ['rash', 'skin', 'eczema', 'psoriasis', 'itching', 'acne', 'mole', 'hives', 'allergy'],
    response: fmt(
      'Skin symptoms like rash, itching, acne, or changing moles can be uncomfortable and sometimes need prompt attention.',
      'Skin problems may come from allergy, infection, eczema, psoriasis, acne, fungal infection, insect bites, or irritation from products. Hives are often allergic and appear as raised itchy patches. Eczema is usually dry and itchy, while psoriasis may form thick scaly patches. A changing mole needs evaluation because some skin cancers start this way.',
      'Prefer gentle fragrance-free soap, moisturizer, avoiding scratching, loose cotton clothing, and sunscreen. For mild itching, an OTC antihistamine or hydrocortisone cream may help if safe for you. Avoid harsh scrubs, steroid creams on the face without advice, popping acne, and ignoring spreading redness or pus.',
      'Seek urgent care for rash with breathing difficulty, face/lip swelling, fever, rapidly spreading redness, severe pain, pus, or a mole that changes size, color, border, or bleeds.'
    ),
  },
  {
    terms: ['joint pain', 'arthritis', 'knee pain', 'back pain', 'neck pain', 'sprain', 'fracture', 'bone pain', 'muscle pain'],
    response: fmt(
      'Pain in joints, muscles, back, neck, or bones can limit movement and daily activity.',
      'These symptoms may result from strain, sprain, poor posture, overuse, arthritis, nerve compression, fracture, or inflammation. Arthritis often causes joint pain, stiffness, swelling, and reduced movement. Back pain with leg radiation can suggest nerve irritation. Injury with deformity or inability to bear weight needs assessment.',
      'Prefer rest for severe acute pain, ice for the first 24-48 hours after injury, heat for stiffness, gentle movement, posture correction, and supportive footwear. OTC pain relief may help if safe for you. Avoid heavy lifting, prolonged bed rest, forced stretching, and ignoring swelling or deformity.',
      'Seek urgent care for injury with deformity, inability to walk, numbness in the groin area, loss of bladder or bowel control, fever with back pain, or a hot swollen joint.'
    ),
  },
  {
    terms: ['anxiety', 'panic', 'stress', 'depression', 'mental health', 'insomnia', 'sleep problem'],
    response: fmt(
      'Mental health symptoms are real health concerns, and it is good that you are asking for support.',
      'Anxiety can cause worry, fast heartbeat, sweating, trembling, chest tightness, stomach upset, and sleep trouble. Depression can cause low mood, loss of interest, fatigue, appetite or sleep changes, guilt, poor concentration, and hopelessness. Insomnia may be related to stress, caffeine, irregular sleep, pain, anxiety, or depression.',
      'Prefer regular sleep timing, daily walking, breathing exercises, reduced caffeine, talking with someone trusted, and booking a mental health consultation if symptoms affect daily life. Avoid alcohol or drugs to cope, isolation, late-night screens, and suddenly stopping psychiatric medicines. Therapy such as CBT can be very helpful.',
      'Seek immediate help if you have thoughts of self-harm, feel unsafe, hear voices telling you to harm yourself, cannot sleep for days with confusion, or have chest pain that may not be anxiety.'
    ),
  },
  {
    terms: ['pregnancy', 'period', 'menstrual', 'pcos', 'pcod', 'fertility', 'infertility'],
    response: fmt(
      'Reproductive health questions can feel personal and stressful, and they deserve clear guidance.',
      'Pregnancy may cause missed period, nausea, breast tenderness, fatigue, and frequent urination, but a test is needed to confirm it. Irregular periods can be related to stress, thyroid issues, PCOS/PCOD, weight change, pregnancy, or hormonal imbalance. PCOS may involve irregular cycles, acne, facial hair growth, weight gain, and ovarian cysts.',
      'Prefer taking a home pregnancy test after a missed period, tracking cycle dates, eating balanced meals, exercising regularly, and seeing a gynecologist for irregular cycles or suspected PCOS. If pregnant, start prenatal care and ask about folic acid. Avoid smoking, alcohol, self-medication, and delaying care for heavy bleeding.',
      'Seek urgent care for heavy bleeding, severe lower abdominal pain, fainting, shoulder-tip pain with pregnancy concern, fever, severe headache with vision changes, or decreased fetal movement after 20 weeks.'
    ),
  },
  {
    terms: ['eye', 'vision', 'blurry vision', 'conjunctivitis', 'glaucoma', 'cataract'],
    response: fmt(
      'Eye and vision problems should be handled carefully because sudden changes can be serious.',
      'Red itchy eyes may suggest allergy or conjunctivitis. Blurry vision can come from eye strain, refractive error, high sugar, cataract, migraine, or more urgent eye conditions. Glaucoma involves optic nerve damage and may cause eye pain, halos, or vision loss. Cataract causes gradual cloudy vision, glare, and difficulty seeing at night.',
      'Prefer avoiding eye rubbing, washing hands, using clean towels, taking screen breaks, and seeing an eye specialist for persistent or sudden symptoms. Lubricating drops may help dryness. Avoid sharing towels, using steroid eye drops without prescription, and ignoring pain or vision loss.',
      'Seek emergency eye care for sudden vision loss, severe eye pain, eye injury, flashes with new floaters, curtain-like shadow, or red painful eye with nausea and halos.'
    ),
  },
  {
    terms: ['ear', 'ear pain', 'hearing', 'tinnitus', 'nose', 'throat', 'tonsil', 'tonsillitis'],
    response: fmt(
      'Ear, nose, and throat symptoms can affect eating, sleep, hearing, and breathing, so details matter.',
      'Ear pain may be due to infection, wax blockage, throat infection referral pain, or jaw issues. Tonsillitis can cause sore throat, fever, swollen tonsils, painful swallowing, and sometimes white patches. Nasal congestion and facial pressure may suggest sinusitis or allergy. Hearing changes or ringing can come from wax, infection, noise exposure, or inner ear problems.',
      'Prefer warm fluids, salt-water gargles for sore throat, saline nasal spray, rest, and avoiding loud noise. Avoid inserting earbuds or objects deep into the ear, smoking, and taking antibiotics without evaluation. See a doctor for severe throat pain, ear discharge, hearing loss, or symptoms lasting more than a week.',
      'Seek urgent care for difficulty breathing or swallowing, drooling, neck swelling, high fever with severe throat pain, sudden hearing loss, severe dizziness, or swelling behind the ear.'
    ),
  },
];

const fallbackResponse = fmt(
  'I understand your health concern, but I need a little more detail to give specific guidance.',
  'Your message does not clearly name a symptom, body part, medical term, duration, or severity. The answer can be very different for fever, chest pain, stomach pain, diabetes, skin rash, anxiety, pregnancy, kidney pain, or breathing difficulty.',
  'Please tell me what you are feeling, where it is happening, how long it has been present, how severe it is, and whether you have fever, vomiting, bleeding, breathing difficulty, weakness, pregnancy, diabetes, or blood pressure problems. Prefer sharing exact readings if you have them. Avoid self-medicating with antibiotics or prescription medicines without a clinician.',
  'I cannot decide emergency level from limited information. Seek emergency care immediately for chest pain, severe breathing trouble, fainting, severe bleeding, sudden one-sided weakness, seizure, severe allergic swelling, or very high fever with confusion.'
);

const getFallbackResponse = (message = '') => {
  const historyDisease = findMedicalHistoryDisease(message);

  if (historyDisease) {
    return buildMedicalHistoryResponse(historyDisease);
  }

  const lowerMessage = message.toLowerCase();
  const matched = responses.find(({ terms }) =>
    terms.some((term) => lowerMessage.includes(term))
  );

  return matched?.response || fallbackResponse;
};

export const askGrokMedicalAssistant = async (message) => {
  if (!process.env.XAI_API_KEY) {
    console.warn('XAI_API_KEY not set. Using fallback response.');
    return getFallbackResponse(message);
  }

  try {
    const response = await axios.post(
      `${process.env.XAI_BASE_URL || 'https://api.x.ai/v1'}/chat/completions`,
      {
        model: process.env.XAI_MODEL || 'grok-3-mini-fast',
        messages: [
          {
            role: 'system',
            content: medicalSystemPrompt,
          },
          {
            role: 'user',
            content: message,
          },
        ],
        temperature: 0.15,
        max_tokens: 900,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.XAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    );

    return (
      response.data?.choices?.[0]?.message?.content?.trim() ||
      getFallbackResponse(message)
    );
  } catch (error) {
    console.error('Grok API Error:', error.response?.data || error.message);
    console.warn('Falling back to built-in medical responses.');
    return getFallbackResponse(message);
  }
};
