export const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'chat', label: 'Chat' },
  { id: 'medical-history', label: 'Medical History' },
  { id: 'services', label: 'Services' },
  { id: 'hospitals', label: 'Hospitals' },
  { id: 'reminders', label: 'Reminders' },
  { id: 'profile', label: 'Profile' },
];

export const reminderItems = [
  {
    title: 'Morning medication',
    detail: 'Take your blood pressure tablet after breakfast with water. Never skip your dose even if you feel well.',
    meta: '8:00 AM',
    category: 'Medication',
  },
  {
    title: 'Hydration check',
    detail: 'Aim for 2 more glasses of water before lunch for better recovery. Dehydration worsens fatigue and concentration.',
    meta: '10:00 AM',
    category: 'Wellness',
  },
  {
    title: 'Blood sugar monitoring',
    detail: 'Check your fasting and post-meal blood sugar levels. Record results for your next doctor visit.',
    meta: '9:00 AM',
    category: 'Diagnostics',
  },
  {
    title: 'Insulin reminder',
    detail: 'Take your prescribed insulin dose 15 minutes before meals. Rotate injection sites to avoid tissue damage.',
    meta: '12:45 PM',
    category: 'Medication',
  },
  {
    title: 'Afternoon medication',
    detail: 'Take your afternoon dose of prescribed medication with a light snack. Keep medicines away from direct sunlight.',
    meta: '2:00 PM',
    category: 'Medication',
  },
  {
    title: 'Eye drop reminder',
    detail: 'Apply your glaucoma eye drops as prescribed. Wait 5 minutes between different eye medications.',
    meta: '3:00 PM',
    category: 'Medication',
  },
  {
    title: 'Evening walk',
    detail: 'A light 20-minute walk can support circulation and improve sleep. Avoid strenuous activity close to bedtime.',
    meta: '6:30 PM',
    category: 'Wellness',
  },
  {
    title: 'Blood pressure check',
    detail: 'Measure your blood pressure in the evening. Sit quietly for 5 minutes before taking a reading.',
    meta: '7:00 PM',
    category: 'Diagnostics',
  },
  {
    title: 'Night medication',
    detail: 'Take your cholesterol-lowering statin before bed — it works best when taken at night.',
    meta: '9:00 PM',
    category: 'Medication',
  },
  {
    title: 'Weekly health review',
    detail: 'Review your weekly symptoms, medication adherence, and vitals. Share the summary with your doctor.',
    meta: 'Sunday',
    category: 'Assurance',
  },
  {
    title: 'Vaccination check',
    detail: 'Verify your vaccination schedule is up to date — flu, tetanus, COVID booster, and age-appropriate shots.',
    meta: 'Monthly',
    category: 'Assurance',
  },
  {
    title: 'Annual health checkup',
    detail: 'Schedule your annual full-body health checkup including blood panel, ECG, and imaging as recommended by your doctor.',
    meta: 'Yearly',
    category: 'Assurance',
  },
  {
    title: 'Insurance renewal',
    detail: 'Review and renew your health insurance policy before expiry. Ensure your coverage includes critical illness and hospitalization.',
    meta: 'Yearly',
    category: 'Assurance',
  },
  {
    title: 'Prescription refill',
    detail: 'Check your current medication stock and refill prescriptions at least 5 days before running out.',
    meta: 'Bi-weekly',
    category: 'Assurance',
  },
  {
    title: 'Breathing exercise',
    detail: 'Practice 5 minutes of deep breathing or pranayama to reduce stress and improve lung capacity.',
    meta: '6:00 AM',
    category: 'Wellness',
  },
  {
    title: 'Stretch & posture',
    detail: 'Do a 10-minute stretching routine to prevent stiffness, especially if you sit for long hours.',
    meta: '11:00 AM',
    category: 'Wellness',
  },
];

export const hospitalItems = [
  {
    title: 'CityCare Multispeciality',
    detail: '24/7 emergency, general medicine, imaging, and advanced diagnostics with experienced specialists.',
    meta: '1.8 km away',
    open247: true,
    specialties: ['Emergency', 'Cardiology', 'Orthopedics', 'Radiology'],
    phone: '+91-11-2345-6789',
    address: 'Sector 12, R K Puram, New Delhi, 110022',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5!2d77.18!3d28.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMz!5e0!3m2!1sen!2sin!4v1',
    mapsLink: 'https://www.google.com/maps/search/CityCare+Multispeciality+New+Delhi',
  },
  {
    title: 'Green Valley Clinic',
    detail: 'Family physician support, pediatric care, and quick appointments with minimal wait times.',
    meta: '2.6 km away',
    open247: false,
    specialties: ['Pediatrics', 'General Medicine', 'Vaccinations'],
    phone: '+91-11-2456-7890',
    address: 'Green Park, Aurobindo Marg, New Delhi, 110016',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5!2d77.20!3d28.53!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMijCsDMx!5e0!3m2!1sen!2sin!4v1',
    mapsLink: 'https://www.google.com/maps/search/Green+Valley+Clinic+Green+Park+New+Delhi',
  },
  {
    title: 'BlueCross Health Center',
    detail: 'Urgent care, preventive screenings, and specialist referrals with on-site lab testing.',
    meta: '4.1 km away',
    open247: true,
    specialties: ['Urgent Care', 'Dermatology', 'ENT', 'Lab Testing'],
    phone: '+91-11-2567-8901',
    address: 'Vasant Kunj, Nelson Mandela Marg, New Delhi, 110070',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5!2d77.15!3d28.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMijCsDMx!5e0!3m2!1sen!2sin!4v1',
    mapsLink: 'https://www.google.com/maps/search/BlueCross+Health+Center+Vasant+Kunj+New+Delhi',
  },
  {
    title: 'Apollo Hospitals',
    detail: 'World-class tertiary care with state-of-the-art surgical facilities and comprehensive cancer center.',
    meta: '5.2 km away',
    open247: true,
    specialties: ['Oncology', 'Neurosurgery', 'Cardiac Surgery', 'Transplants'],
    phone: '+91-11-2692-5858',
    address: 'Sarita Vihar, Delhi - Mathura Road, New Delhi, 110076',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.0!2d77.29!3d28.50!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce6f1%3A0x5b7e4b3e2f1a0c0!2sApollo+Hospitals!5e0!3m2!1sen!2sin!4v1',
    mapsLink: 'https://www.google.com/maps/search/Apollo+Hospitals+Sarita+Vihar+New+Delhi',
  },
  {
    title: 'Fortis Memorial Research Institute',
    detail: 'Multi-organ transplant center with robotic surgery, advanced neurosciences, and international patient services.',
    meta: '6.8 km away',
    open247: true,
    specialties: ['Robotic Surgery', 'Neurosciences', 'Organ Transplant', 'Gastroenterology'],
    phone: '+91-124-496-2200',
    address: 'Sector 44, Opposite HUDA City Centre, Gurugram, Haryana 122002',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.0!2d77.08!3d28.46!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b5%3A0x5b7e4b3e2f1a0c0!2sFortis+Memorial!5e0!3m2!1sen!2sin!4v1',
    mapsLink: 'https://www.google.com/maps/search/Fortis+Memorial+Research+Institute+Gurugram',
  },
  {
    title: 'Max Super Speciality Hospital',
    detail: 'Leading center for cardiac sciences, oncology, and minimally invasive surgical procedures.',
    meta: '7.4 km away',
    open247: true,
    specialties: ['Cardiac Sciences', 'Cancer Care', 'Bariatric Surgery', 'Urology'],
    phone: '+91-11-2651-5050',
    address: '1, 2, Press Enclave Road, Saket, New Delhi, 110017',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.5!2d77.22!3d28.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b5%3A0x5b7e4b3e2f1a0c0!2sMax+Hospital+Saket!5e0!3m2!1sen!2sin!4v1',
    mapsLink: 'https://www.google.com/maps/search/Max+Super+Speciality+Hospital+Saket+New+Delhi',
  },
  {
    title: 'Medanta - The Medicity',
    detail: 'One of India\u2019s largest multi-super specialty hospitals with 20+ specialties under one roof.',
    meta: '8.3 km away',
    open247: true,
    specialties: ['Heart Institute', 'Kidney & Urology', 'Bone & Joint', 'Liver Transplant'],
    phone: '+91-124-414-1414',
    address: 'CH Baktawar Singh Road, Sector 38, Gurugram, Haryana 122001',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.0!2d77.05!3d28.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b5%3A0x5b7e4b3e2f1a0c0!2sMedanta+Medicity!5e0!3m2!1sen!2sin!4v1',
    mapsLink: 'https://www.google.com/maps/search/Medanta+The+Medicity+Gurugram',
  },
  {
    title: 'AIIMS (All India Institute of Medical Sciences)',
    detail: 'Premier government hospital offering affordable world-class treatment and cutting-edge research.',
    meta: '9.5 km away',
    open247: true,
    specialties: ['Trauma Center', 'Burns Unit', 'Ophthalmology', 'Psychiatry'],
    phone: '+91-11-2658-8500',
    address: 'Ansari Nagar, Aurobindo Marg, New Delhi, 110029',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.0!2d77.21!3d28.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2%3A0x5b7e4b3e2f1a0c0!2sAIIMS+New+Delhi!5e0!3m2!1sen!2sin!4v1',
    mapsLink: 'https://www.google.com/maps/search/AIIMS+New+Delhi',
  },
  {
    title: 'Safdarjung Hospital',
    detail: 'One of the largest government hospitals with extensive outpatient services and specialist departments.',
    meta: '10.1 km away',
    open247: true,
    specialties: ['General Surgery', 'Obstetrics', 'Pediatrics', 'Pulmonology'],
    phone: '+91-11-2619-1095',
    address: 'Safdarjung Campus, Ansari Nagar, New Delhi, 110029',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.0!2d77.21!3d28.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2%3A0x5b7e4b3e2f1a0c0!2sSafdarjung+Hospital!5e0!3m2!1sen!2sin!4v1',
    mapsLink: 'https://www.google.com/maps/search/Safdarjung+Hospital+New+Delhi',
  },
];

export const heroStats = [
  { label: 'Available', value: '24/7 guidance' },
  { label: 'Built for', value: 'Symptom support' },
  { label: 'Includes', value: 'Appointments & reminders' },
];

export const featureCards = [
  {
    title: 'Symptom Guidance',
    description:
      'Get calm, readable responses for common health concerns before your next care step.',
  },
  {
    title: 'Smart Follow-ups',
    description:
      'Use guided prompts to continue the conversation without typing every question from scratch.',
  },
  {
    title: 'Care Coordination',
    description:
      'Review hospital options, reminders, and appointment-related help in one place.',
  },
];

export const heroPreviewMessages = [
  {
    id: 'preview-bot',
    sender: 'bot',
    text: 'Hello, I am MediBot AI. Tell me how you are feeling today.',
  },
  {
    id: 'preview-user',
    sender: 'user',
    text: 'I have had a mild fever since last night.',
  },
  {
    id: 'preview-bot-followup',
    sender: 'bot',
    text: 'Rest, fluids, and temperature tracking can help. Seek medical care if it keeps rising or you feel short of breath.',
  },
];

export const heroPreviewHighlights = [
  'Symptom guidance',
  'Medication reminders',
  'Nearby hospitals',
];

export const quickQuestions = [
  'I have fever',
  'Book appointment',
  'I have a headache',
  'Find nearby hospital',
  'I have a cough',
  'Check my symptoms',
];

export const careSnapshotCards = [
  {
    title: 'Medication Reminder',
    detail: 'Take your next wellness supplement after lunch with water.',
    badge: '1:00 PM',
  },
  {
    title: 'Care Tip',
    detail: 'Rest and hydration can help support mild viral symptom recovery.',
    badge: 'Today',
  },
];

export const hospitalSupportCards = [
  {
    title: 'CityCare ER',
    detail: 'Emergency and urgent care support with 24/7 intake.',
    badge: '12 min away',
  },
  {
    title: 'HealthSpring Clinic',
    detail: 'Same-day appointments for general physician consultation.',
    badge: '18 min away',
  },
  {
    title: 'Apollo 24/7',
    detail: 'Round-the-clock emergency and critical care services.',
    badge: '20 min away',
  },
];

export const serviceItems = [
  {
    title: 'Emergency Care',
    detail: '24/7 emergency medical services with trained paramedics and rapid response teams for critical situations.',
    badge: '24/7',
    category: 'emergency',
    relatedBodyPart: 'Heart & Cardiovascular',
  },
  {
    title: 'Ambulance Services',
    detail: 'Quick ambulance dispatch with GPS tracking and pre-hospital care for safe patient transport.',
    badge: 'On-demand',
    category: 'emergency',
    relatedBodyPart: 'Heart & Cardiovascular',
  },
  {
    title: 'General Consultation',
    detail: 'Book appointments with experienced general physicians for routine check-ups and health concerns.',
    badge: 'Popular',
    category: 'consultation',
    relatedBodyPart: 'Head & Brain',
  },
  {
    title: 'Telemedicine',
    detail: 'Connect with doctors via video call from the comfort of your home for non-emergency consultations.',
    badge: 'Virtual',
    category: 'consultation',
    relatedBodyPart: 'Mental Health',
  },
  {
    title: 'Second Opinion',
    detail: 'Get expert second opinions from senior specialists for complex diagnoses and treatment plans.',
    badge: 'Verified',
    category: 'consultation',
    relatedBodyPart: 'Blood & Immune',
  },
  {
    title: 'Blood Tests',
    detail: 'Comprehensive blood panels with home sample collection and fast digital report delivery.',
    badge: 'Home pickup',
    category: 'diagnostics',
    relatedBodyPart: 'Blood & Immune',
  },
  {
    title: 'Imaging & Scans',
    detail: 'X-ray, MRI, CT scan, and ultrasound services with board-certified radiologist interpretations.',
    badge: 'Advanced',
    category: 'diagnostics',
    relatedBodyPart: 'Bones & Joints',
  },
  {
    title: 'Health Checkup Packages',
    detail: 'Preventive health screening packages tailored by age, gender, and medical history for early detection.',
    badge: 'Annual',
    category: 'diagnostics',
    relatedBodyPart: 'Blood & Immune',
  },
  {
    title: 'Mental Health Support',
    detail: 'Confidential counseling and therapy sessions with licensed psychologists and psychiatrists.',
    badge: 'Private',
    category: 'wellness',
    relatedBodyPart: 'Mental Health',
  },
  {
    title: 'Nutrition & Diet',
    detail: 'Personalized diet plans and nutritional guidance from certified dietitians for healthier living.',
    badge: 'Personalized',
    category: 'wellness',
    relatedBodyPart: 'Stomach & Digestive',
  },
  {
    title: 'Physiotherapy',
    detail: 'Rehabilitation and pain management programs with certified physiotherapists, available at home or clinic.',
    badge: 'Recovery',
    category: 'wellness',
    relatedBodyPart: 'Bones & Joints',
  },
  {
    title: 'Cardiology',
    detail: 'Heart health assessments, ECG, echocardiography, and interventional cardiology procedures.',
    badge: 'Heart care',
    category: 'specialist',
    relatedBodyPart: 'Heart & Cardiovascular',
  },
  {
    title: 'Orthopedics',
    detail: 'Joint replacement, sports injury treatment, spine care, and fracture management by expert surgeons.',
    badge: 'Bone & Joint',
    category: 'specialist',
    relatedBodyPart: 'Bones & Joints',
  },
  {
    title: 'Dermatology',
    detail: 'Skin, hair, and nail care including acne treatment, allergy testing, and cosmetic dermatology.',
    badge: 'Skin care',
    category: 'specialist',
    relatedBodyPart: 'Skin',
  },
  {
    title: 'Pediatrics',
    detail: 'Specialized care for infants, children, and adolescents including vaccinations and growth monitoring.',
    badge: 'Kids care',
    category: 'specialist',
    relatedBodyPart: 'Ears, Nose & Throat',
  },
];

export const bodyPartDiseases = [
  {
    bodyPart: 'Head & Brain',
    icon: '🧠',
    diseases: [
      { name: 'Migraine', description: 'Severe recurring headache often with nausea, light sensitivity, and visual disturbances.', symptoms: 'Throbbing head pain, nausea, aura, sensitivity to light/sound', treatment: 'Pain relievers, triptans, anti-nausea meds, lifestyle modifications', severity: 'Moderate', chatQuery: 'I have a migraine' },
      { name: 'Epilepsy', description: 'Neurological disorder causing recurrent seizures due to abnormal brain activity.', symptoms: 'Seizures, loss of consciousness, confusion, staring spells', treatment: 'Anti-epileptic drugs, vagus nerve stimulation, surgery in some cases', severity: 'Serious', chatQuery: 'What is epilepsy' },
      { name: 'Stroke', description: 'Interrupted blood supply to the brain causing brain tissue damage. Requires emergency care.', symptoms: 'Face drooping, arm weakness, speech difficulty (FAST), sudden confusion', treatment: 'Clot-busting drugs (tPA), thrombectomy, rehabilitation therapy', severity: 'Critical', chatQuery: 'Stroke symptoms and prevention' },
      { name: 'Meningitis', description: 'Inflammation of the protective membranes around the brain and spinal cord.', symptoms: 'Severe headache, fever, stiff neck, light sensitivity, rash', treatment: 'Antibiotics (bacterial), antivirals (viral), hospitalization', severity: 'Critical', chatQuery: 'What are signs of meningitis' },
      { name: 'Concussion', description: 'Mild traumatic brain injury from a blow to the head causing temporary brain function disruption.', symptoms: 'Headache, confusion, dizziness, memory issues, nausea', treatment: 'Rest, gradual return to activity, medical monitoring', severity: 'Moderate', chatQuery: 'I hit my head and feel dizzy' },
    ],
  },
  {
    bodyPart: 'Eyes',
    icon: '👁️',
    diseases: [
      { name: 'Conjunctivitis (Pink Eye)', description: 'Inflammation or infection of the transparent membrane lining the eyelid and eyeball.', symptoms: 'Redness, itching, tearing, discharge, crusting', treatment: 'Antibiotic drops (bacterial), antihistamines (allergic), warm compresses', severity: 'Mild', chatQuery: 'My eyes are red and itchy' },
      { name: 'Glaucoma', description: 'Damage to the optic nerve from high eye pressure, leading to progressive vision loss.', symptoms: 'Gradual peripheral vision loss, eye pain, blurred vision', treatment: 'Eye drops, laser treatment, surgery to lower eye pressure', severity: 'Serious', chatQuery: 'What is glaucoma' },
      { name: 'Cataract', description: 'Clouding of the eye lens causing blurred vision, common in aging.', symptoms: 'Blurred vision, faded colors, halos around lights, night vision difficulty', treatment: 'Cataract surgery with artificial lens implant', severity: 'Moderate', chatQuery: 'I have blurry vision and halos' },
      { name: 'Macular Degeneration', description: 'Deterioration of the central retina causing loss of central vision, mainly in older adults.', symptoms: 'Blurred central vision, difficulty reading, distorted vision', treatment: 'Anti-VEGF injections, laser therapy, vision aids', severity: 'Serious', chatQuery: 'I have trouble seeing in the center' },
    ],
  },
  {
    bodyPart: 'Ears, Nose & Throat',
    icon: '👂',
    diseases: [
      { name: 'Otitis Media (Ear Infection)', description: 'Infection of the middle ear causing pain and sometimes fever, common in children.', symptoms: 'Ear pain, fever, hearing difficulty, fluid drainage', treatment: 'Antibiotics, pain relievers, ear drops, watchful waiting', severity: 'Mild', chatQuery: 'My ear hurts and I have fever' },
      { name: 'Sinusitis', description: 'Inflammation of the sinuses causing congestion, facial pain, and discharge.', symptoms: 'Facial pain/pressure, nasal congestion, thick discharge, reduced smell', treatment: 'Decongestants, saline irrigation, antibiotics (bacterial), steroids', severity: 'Mild', chatQuery: 'I have sinus pain and congestion' },
      { name: 'Tonsillitis', description: 'Inflammation of the tonsils, usually from viral or bacterial infection.', symptoms: 'Sore throat, swollen tonsils, difficulty swallowing, fever', treatment: 'Antibiotics (strep), pain relievers, tonsillectomy if recurrent', severity: 'Mild', chatQuery: 'My throat hurts and tonsils are swollen' },
      { name: 'Hearing Loss', description: 'Partial or total inability to hear, can be conductive or sensorineural.', symptoms: 'Difficulty hearing conversations, muffled sounds, ringing (tinnitus)', treatment: 'Hearing aids, cochlear implants, treating underlying cause', severity: 'Moderate', chatQuery: 'I am having trouble hearing' },
    ],
  },
  {
    bodyPart: 'Heart & Cardiovascular',
    icon: '❤️',
    diseases: [
      { name: 'Coronary Artery Disease', description: 'Narrowing of coronary arteries reducing blood flow to the heart muscle.', symptoms: 'Chest pain (angina), shortness of breath, fatigue', treatment: 'Lifestyle changes, statins, angioplasty, bypass surgery', severity: 'Serious', chatQuery: 'I have chest pain when walking' },
      { name: 'Heart Attack (Myocardial Infarction)', description: 'Blocked blood flow to the heart muscle causing tissue damage. Medical emergency.', symptoms: 'Crushing chest pain, arm/jaw pain, sweating, nausea, breathlessness', treatment: 'Emergency: aspirin, clot-busting drugs, angioplasty, stent', severity: 'Critical', chatQuery: 'I have severe chest pain' },
      { name: 'Arrhythmia', description: 'Abnormal heart rhythm — too fast, too slow, or irregular.', symptoms: 'Palpitations, dizziness, fainting, shortness of breath, chest discomfort', treatment: 'Medications, pacemaker, defibrillator, ablation therapy', severity: 'Moderate', chatQuery: 'My heart beats irregularly' },
      { name: 'Hypertension (High BP)', description: 'Persistently elevated blood pressure increasing risk of heart disease and stroke.', symptoms: 'Often no symptoms; headaches, dizziness, nosebleeds in severe cases', treatment: 'Lifestyle changes, antihypertensive medications, regular monitoring', severity: 'Serious', chatQuery: 'My blood pressure is high' },
      { name: 'Heart Failure', description: 'Heart cannot pump enough blood to meet body needs.', symptoms: 'Shortness of breath, swelling in legs, fatigue, rapid weight gain', treatment: 'Medications (ACE inhibitors, beta-blockers), devices, transplant', severity: 'Critical', chatQuery: 'I am short of breath and legs are swollen' },
    ],
  },
  {
    bodyPart: 'Lungs & Respiratory',
    icon: '🫁',
    diseases: [
      { name: 'Asthma', description: 'Chronic airway inflammation causing recurring breathing difficulty.', symptoms: 'Wheezing, shortness of breath, chest tightness, coughing', treatment: 'Rescue inhalers (albuterol), controller medications, trigger avoidance', severity: 'Moderate', chatQuery: 'I am wheezing and cannot breathe' },
      { name: 'COPD', description: 'Chronic obstructive pulmonary disease — progressive lung damage, often from smoking.', symptoms: 'Chronic cough, mucus, shortness of breath, frequent infections', treatment: 'Bronchodilators, steroids, oxygen therapy, pulmonary rehab', severity: 'Serious', chatQuery: 'I have chronic cough and breathing issues' },
      { name: 'Pneumonia', description: 'Infection inflaming the air sacs in one or both lungs.', symptoms: 'Cough with phlegm, fever, chills, difficulty breathing, chest pain', treatment: 'Antibiotics (bacterial), antivirals, rest, fluids, hospitalization if severe', severity: 'Serious', chatQuery: 'I have fever cough and chest pain' },
      { name: 'Tuberculosis (TB)', description: 'Bacterial infection primarily affecting the lungs, spread through air.', symptoms: 'Persistent cough (3+ weeks), coughing blood, night sweats, weight loss, fever', treatment: '6-9 month antibiotic course (isoniazid, rifampin)', severity: 'Serious', chatQuery: 'I have been coughing for weeks' },
    ],
  },
  {
    bodyPart: 'Stomach & Digestive',
    icon: '🫄',
    diseases: [
      { name: 'GERD (Acid Reflux)', description: 'Chronic acid reflux where stomach acid flows back into the esophagus.', symptoms: 'Heartburn, regurgitation, difficulty swallowing, chest pain', treatment: 'Antacids, PPIs (omeprazole), lifestyle/diet changes', severity: 'Mild', chatQuery: 'I have acid reflux and heartburn' },
      { name: 'Gastritis', description: 'Inflammation of the stomach lining causing pain and indigestion.', symptoms: 'Upper abdominal pain, nausea, vomiting, bloating, loss of appetite', treatment: 'Antacids, PPIs, H. pylori antibiotics, dietary changes', severity: 'Mild', chatQuery: 'My stomach burns and I feel nauseous' },
      { name: 'Irritable Bowel Syndrome (IBS)', description: 'Chronic digestive disorder causing abdominal pain and altered bowel habits.', symptoms: 'Abdominal cramping, bloating, diarrhea/constipation, gas', treatment: 'Dietary modifications, stress management, antispasmodics, probiotics', severity: 'Moderate', chatQuery: 'I have stomach cramps and bloating' },
      { name: 'Liver Cirrhosis', description: 'Late-stage liver disease where healthy tissue is replaced by scar tissue.', symptoms: 'Fatigue, jaundice, swelling, easy bruising, confusion', treatment: 'Treat underlying cause, medications, liver transplant if advanced', severity: 'Critical', chatQuery: 'My skin is yellow and I feel tired' },
      { name: 'Gallstones', description: 'Hard deposits in the gallbladder causing pain and digestive issues.', symptoms: 'Sudden intense upper right abdominal pain, nausea, vomiting, jaundice', treatment: 'Gallbladder removal surgery, medication to dissolve stones', severity: 'Moderate', chatQuery: 'I have sharp pain in my upper right abdomen' },
    ],
  },
  {
    bodyPart: 'Kidneys & Urinary',
    icon: '🫘',
    diseases: [
      { name: 'Kidney Stones', description: 'Hard mineral deposits forming inside the kidneys causing severe pain.', symptoms: 'Severe flank/back pain, blood in urine, nausea, frequent urination', treatment: 'Hydration, pain medication, lithotripsy, ureteroscopy', severity: 'Moderate', chatQuery: 'I have severe back pain and blood in urine' },
      { name: 'Chronic Kidney Disease', description: 'Gradual loss of kidney function over time, often from diabetes or hypertension.', symptoms: 'Fatigue, swelling, changes in urination, nausea, shortness of breath', treatment: 'Blood pressure/sugar control, dialysis, kidney transplant', severity: 'Serious', chatQuery: 'My kidneys are not working well' },
      { name: 'Urinary Tract Infection (UTI)', description: 'Bacterial infection in any part of the urinary system.', symptoms: 'Burning urination, frequent urge, cloudy urine, pelvic pain', treatment: 'Antibiotics, increased fluid intake, cranberry supplements', severity: 'Mild', chatQuery: 'It burns when I urinate' },
    ],
  },
  {
    bodyPart: 'Bones & Joints',
    icon: '🦴',
    diseases: [
      { name: 'Osteoarthritis', description: 'Degenerative joint disease from cartilage breakdown causing pain and stiffness.', symptoms: 'Joint pain, stiffness, reduced range of motion, bone spurs', treatment: 'Pain relievers, physical therapy, joint injections, surgery', severity: 'Moderate', chatQuery: 'My joints are stiff and painful' },
      { name: 'Rheumatoid Arthritis', description: 'Autoimmune disease attacking joint linings causing inflammation and deformity.', symptoms: 'Joint swelling, morning stiffness, fatigue, symmetrical joint involvement', treatment: 'DMARDs, biologics, steroids, physical therapy', severity: 'Serious', chatQuery: 'My joints are swollen and stiff in the morning' },
      { name: 'Osteoporosis', description: 'Weakened bones becoming fragile and more likely to fracture.', symptoms: 'Often no symptoms until fracture; loss of height, stooped posture', treatment: 'Bisphosphonates, calcium/vitamin D supplements, weight-bearing exercise', severity: 'Moderate', chatQuery: 'I have weak bones and back pain' },
      { name: 'Fracture', description: 'A break in a bone, ranging from hairline crack to complete break.', symptoms: 'Pain, swelling, bruising, deformity, inability to move the area', treatment: 'Immobilization (cast/splint), realignment, surgery if severe', severity: 'Moderate', chatQuery: 'I think I broke my bone' },
    ],
  },
  {
    bodyPart: 'Skin',
    icon: '🩹',
    diseases: [
      { name: 'Eczema (Atopic Dermatitis)', description: 'Chronic skin condition causing inflamed, itchy, cracked skin.', symptoms: 'Dry itchy skin, red patches, small bumps, oozing, crusting', treatment: 'Moisturizers, topical steroids, antihistamines, avoiding triggers', severity: 'Mild', chatQuery: 'My skin is dry and very itchy' },
      { name: 'Psoriasis', description: 'Autoimmune condition causing rapid skin cell buildup forming scales and red patches.', symptoms: 'Red scaly patches, itching, burning, thick pitted nails, joint pain', treatment: 'Topical treatments, phototherapy, systemic medications, biologics', severity: 'Moderate', chatQuery: 'I have red scaly patches on my skin' },
      { name: 'Acne', description: 'Skin condition from clogged hair follicles causing pimples, blackheads, and cysts.', symptoms: 'Pimples, blackheads, whiteheads, cystic lesions, scarring', treatment: 'Benzoyl peroxide, salicylic acid, retinoids, antibiotics, isotretinoin', severity: 'Mild', chatQuery: 'I have severe acne breakouts' },
      { name: 'Skin Cancer', description: 'Abnormal growth of skin cells, often from sun exposure. Can be melanoma or non-melanoma.', symptoms: 'New/changeable moles, sores that won\'t heal, unusual skin growths', treatment: 'Surgical removal, Mohs surgery, radiation, immunotherapy (melanoma)', severity: 'Critical', chatQuery: 'I have a mole that is changing' },
    ],
  },
  {
    bodyPart: 'Blood & Immune',
    icon: '🩸',
    diseases: [
      { name: 'Anemia', description: 'Deficiency of red blood cells or hemoglobin causing fatigue and weakness.', symptoms: 'Fatigue, pale skin, shortness of breath, dizziness, cold hands/feet', treatment: 'Iron supplements, B12 injections, treating underlying cause', severity: 'Mild', chatQuery: 'I feel tired and look pale' },
      { name: 'Diabetes (Type 1 & 2)', description: 'Chronic condition affecting how the body processes blood sugar (glucose).', symptoms: 'Increased thirst, frequent urination, hunger, fatigue, blurred vision', treatment: 'Insulin (Type 1), metformin/lifestyle (Type 2), blood sugar monitoring', severity: 'Serious', chatQuery: 'My blood sugar level is high' },
      { name: 'Leukemia', description: 'Cancer of blood-forming tissues including bone marrow and lymphatic system.', symptoms: 'Fatigue, frequent infections, unexplained weight loss, easy bruising/bleeding', treatment: 'Chemotherapy, radiation, stem cell transplant, targeted therapy', severity: 'Critical', chatQuery: 'I bruise easily and feel very tired' },
      { name: 'HIV/AIDS', description: 'Viral infection attacking the immune system, reducing ability to fight infections.', symptoms: 'Flu-like illness initially, then persistent infections, weight loss, night sweats', treatment: 'Antiretroviral therapy (ART), prevention of opportunistic infections', severity: 'Critical', chatQuery: 'What are early signs of HIV' },
    ],
  },
  {
    bodyPart: 'Reproductive System',
    icon: '🫀',
    diseases: [
      { name: 'PCOS/PCOD', description: 'Hormonal disorder causing enlarged ovaries with small cysts, common in women.', symptoms: 'Irregular periods, excess hair growth, acne, weight gain, infertility', treatment: 'Birth control pills, metformin, lifestyle changes, fertility treatment', severity: 'Moderate', chatQuery: 'I have irregular periods and acne' },
      { name: 'Endometriosis', description: 'Tissue similar to uterine lining grows outside the uterus causing pain.', symptoms: 'Severe menstrual cramps, chronic pelvic pain, pain during intercourse, infertility', treatment: 'Pain medication, hormone therapy, laparoscopic surgery', severity: 'Moderate', chatQuery: 'I have severe period pain' },
      { name: 'Prostate Enlargement (BPH)', description: 'Non-cancerous prostate enlargement common in older men affecting urination.', symptoms: 'Frequent urination, weak stream, urgency, nighttime urination', treatment: 'Alpha-blockers, 5-alpha reductase inhibitors, surgery if needed', severity: 'Moderate', chatQuery: 'I urinate frequently at night' },
      { name: 'Cervical Cancer', description: 'Cancer of the cervix, often caused by HPV. Preventable with vaccination and screening.', symptoms: 'Abnormal vaginal bleeding, pelvic pain, discharge, pain during intercourse', treatment: 'Surgery, radiation, chemotherapy, HPV vaccination for prevention', severity: 'Critical', chatQuery: 'I have abnormal vaginal bleeding' },
    ],
  },
  {
    bodyPart: 'Mental Health',
    icon: '🧘',
    diseases: [
      { name: 'Anxiety Disorder', description: 'Excessive worry and fear interfering with daily activities.', symptoms: 'Restlessness, rapid heartbeat, sweating, difficulty concentrating, insomnia', treatment: 'CBT, SSRIs, benzodiazepines (short-term), mindfulness, exercise', severity: 'Moderate', chatQuery: 'I feel anxious all the time' },
      { name: 'Depression', description: 'Persistent feelings of sadness, hopelessness, and loss of interest in activities.', symptoms: 'Persistent sadness, loss of interest, sleep changes, appetite changes, fatigue', treatment: 'SSRIs/SNRIs, CBT, interpersonal therapy, lifestyle changes', severity: 'Serious', chatQuery: 'I feel sad and hopeless' },
      { name: 'Bipolar Disorder', description: 'Mood disorder causing extreme shifts between mania and depression.', symptoms: 'Mood swings, elevated mood (mania), depressive episodes, impulsivity', treatment: 'Mood stabilizers, antipsychotics, psychotherapy, lifestyle management', severity: 'Serious', chatQuery: 'My mood swings are extreme' },
      { name: 'PTSD', description: 'Post-traumatic stress disorder from experiencing or witnessing a traumatic event.', symptoms: 'Flashbacks, nightmares, severe anxiety, avoidance, emotional numbness', treatment: 'Trauma-focused CBT, EMDR, SSRIs, support groups', severity: 'Serious', chatQuery: 'I have flashbacks from a traumatic event' },
    ],
  },
];
