import { pool } from '../config/db.js';

const profileFields = [
  'id',
  'user_id',
  'age',
  'blood_group',
  'gender',
  'height_cm',
  'weight_kg',
  'allergies',
  'chronic_conditions',
  'current_medications',
  'emergency_contact_name',
  'emergency_contact_phone',
  'updated_at',
].join(', ');

export const createMedicalProfile = async ({
  userId,
  age,
  bloodGroup,
  gender,
  heightCm,
  weightKg,
  allergies,
  chronicConditions,
  currentMedications,
  emergencyContactName,
  emergencyContactPhone,
}) => {
  const [result] = await pool.execute(
    `INSERT INTO medical_profiles
      (user_id, age, blood_group, gender, height_cm, weight_kg, allergies, chronic_conditions, current_medications, emergency_contact_name, emergency_contact_phone)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      userId,
      age ?? null,
      bloodGroup ?? null,
      gender ?? null,
      heightCm ?? null,
      weightKg ?? null,
      allergies ?? null,
      chronicConditions ?? null,
      currentMedications ?? null,
      emergencyContactName ?? null,
      emergencyContactPhone ?? null,
    ],
  );

  return findMedicalProfileByUserId(userId);
};

export const findMedicalProfileByUserId = async (userId) => {
  const [rows] = await pool.execute(
    `SELECT ${profileFields} FROM medical_profiles WHERE user_id = ? LIMIT 1`,
    [userId],
  );
  return rows[0] || null;
};

export const updateMedicalProfile = async (userId, fields) => {
  const allowedFields = {
    age: 'age',
    bloodGroup: 'blood_group',
    gender: 'gender',
    heightCm: 'height_cm',
    weightKg: 'weight_kg',
    allergies: 'allergies',
    chronicConditions: 'chronic_conditions',
    currentMedications: 'current_medications',
    emergencyContactName: 'emergency_contact_name',
    emergencyContactPhone: 'emergency_contact_phone',
  };

  const setClauses = [];
  const values = [];

  for (const [key, column] of Object.entries(allowedFields)) {
    if (key in fields) {
      setClauses.push(`${column} = ?`);
      values.push(fields[key] ?? null);
    }
  }

  if (setClauses.length === 0) {
    return findMedicalProfileByUserId(userId);
  }

  values.push(userId);
  await pool.execute(
    `UPDATE medical_profiles SET ${setClauses.join(', ')} WHERE user_id = ?`,
    values,
  );

  return findMedicalProfileByUserId(userId);
};

export const listAllMedicalProfiles = async () => {
  const [rows] = await pool.execute(
    `SELECT mp.*, u.name, u.email, u.mobile
     FROM medical_profiles mp
     INNER JOIN users u ON u.id = mp.user_id
     ORDER BY mp.updated_at DESC`,
  );
  return rows;
};
