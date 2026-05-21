import { useEffect, useState } from 'react';
import { getMedicalProfile, createMedicalProfile, updateMedicalProfile } from '../api/medicalProfile';
import { logoutUser } from '../api/auth';

function ProfilePage({ user, onLogout }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    age: '',
    bloodGroup: '',
    gender: '',
    heightCm: '',
    weightKg: '',
    allergies: '',
    chronicConditions: '',
    currentMedications: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getMedicalProfile();
      setProfile(data);
      if (data) {
        setFormData({
          age: data.age ?? '',
          bloodGroup: data.blood_group ?? '',
          gender: data.gender ?? '',
          heightCm: data.height_cm ?? '',
          weightKg: data.weight_kg ?? '',
          allergies: data.allergies ?? '',
          chronicConditions: data.chronic_conditions ?? '',
          currentMedications: data.current_medications ?? '',
          emergencyContactName: data.emergency_contact_name ?? '',
          emergencyContactPhone: data.emergency_contact_phone ?? '',
        });
      }
    } catch {
      // Profile not found is okay — user can create one
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const payload = {
        ...formData,
        age: formData.age ? Number(formData.age) : null,
        heightCm: formData.heightCm ? Number(formData.heightCm) : null,
        weightKg: formData.weightKg ? Number(formData.weightKg) : null,
      };

      let result;
      if (profile) {
        result = await updateMedicalProfile(payload);
        setSuccess('Medical profile updated successfully.');
      } else {
        result = await createMedicalProfile(payload);
        setSuccess('Medical profile created successfully.');
      }
      setProfile(result);
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save medical profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      // Ignore logout errors
    }
    onLogout();
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-slate-500 dark:text-slate-400">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 lg:space-y-8">
      <section className="relative overflow-hidden rounded-[2.1rem] border border-white/70 bg-white/78 p-6 shadow-[0_30px_90px_-44px_rgba(15,23,42,0.48)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/76 sm:p-8">
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-500 text-xl font-bold text-white shadow-[0_18px_44px_-22px_rgba(14,165,233,0.7)]">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                {user?.name || 'User'}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-medium text-red-600 transition hover:-translate-y-0.5 hover:bg-red-100 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/20"
          >
            Sign Out
          </button>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/70 bg-white/78 p-6 shadow-[0_24px_80px_-44px_rgba(15,23,42,0.44)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/76 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
              Medical Details
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Keep your health information up to date for better guidance.
            </p>
          </div>
          {!editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="rounded-2xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-600 transition hover:-translate-y-0.5 hover:bg-sky-100 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-300"
            >
              {profile ? 'Edit Profile' : 'Add Details'}
            </button>
          )}
        </div>

        {error && (
          <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
            {success}
          </div>
        )}

        {editing ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Age</label>
                <input type="number" name="age" value={formData.age} onChange={handleChange} min="0" max="150" className="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white" placeholder="Age" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Blood Group</label>
                <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white">
                  <option value="">Select</option>
                  <option value="A+">A+</option><option value="A-">A-</option>
                  <option value="B+">B+</option><option value="B-">B-</option>
                  <option value="AB+">AB+</option><option value="AB-">AB-</option>
                  <option value="O+">O+</option><option value="O-">O-</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white">
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Height (cm)</label>
                <input type="number" name="heightCm" value={formData.heightCm} onChange={handleChange} min="0" max="300" step="0.1" className="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white" placeholder="170" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Weight (kg)</label>
                <input type="number" name="weightKg" value={formData.weightKg} onChange={handleChange} min="0" max="500" step="0.1" className="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white" placeholder="70" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Allergies</label>
                <input type="text" name="allergies" value={formData.allergies} onChange={handleChange} className="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white" placeholder="e.g. Penicillin, Peanuts" />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Chronic Conditions</label>
                <textarea name="chronicConditions" value={formData.chronicConditions} onChange={handleChange} rows={3} className="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white" placeholder="e.g. Diabetes, Hypertension" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Current Medications</label>
                <textarea name="currentMedications" value={formData.currentMedications} onChange={handleChange} rows={3} className="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white" placeholder="e.g. Metformin 500mg, Lisinopril" />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Emergency Contact Name</label>
                <input type="text" name="emergencyContactName" value={formData.emergencyContactName} onChange={handleChange} className="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white" placeholder="Contact person name" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Emergency Contact Phone</label>
                <input type="tel" name="emergencyContactPhone" value={formData.emergencyContactPhone} onChange={handleChange} className="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white" placeholder="+91 XXXXX XXXXX" />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_24px_44px_-24px_rgba(14,165,233,0.7)] transition hover:-translate-y-0.5 disabled:opacity-60">
                {saving ? 'Saving...' : profile ? 'Update Profile' : 'Save Profile'}
              </button>
              <button type="button" onClick={() => setEditing(false)} className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-600 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div>
            {profile ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { label: 'Age', value: profile.age ? `${profile.age} years` : '—' },
                  { label: 'Blood Group', value: profile.blood_group || '—' },
                  { label: 'Gender', value: profile.gender || '—' },
                  { label: 'Height', value: profile.height_cm ? `${profile.height_cm} cm` : '—' },
                  { label: 'Weight', value: profile.weight_kg ? `${profile.weight_kg} kg` : '—' },
                  { label: 'Allergies', value: profile.allergies || '—' },
                  { label: 'Chronic Conditions', value: profile.chronic_conditions || '—' },
                  { label: 'Current Medications', value: profile.current_medications || '—' },
                  { label: 'Emergency Contact', value: profile.emergency_contact_name || '—' },
                  { label: 'Emergency Phone', value: profile.emergency_contact_phone || '—' },
                ].map((item) => (
                  <div key={item.label} className="rounded-[1.4rem] border border-slate-200/80 bg-slate-50/90 px-4 py-4 dark:border-white/10 dark:bg-white/5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400 dark:text-slate-500">{item.label}</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50/80 p-8 text-center dark:border-white/10 dark:bg-white/5">
                <p className="text-sm text-slate-500 dark:text-slate-400">No medical profile yet. Add your details for personalized guidance.</p>
                <button type="button" onClick={() => setEditing(true)} className="mt-4 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_24px_44px_-24px_rgba(14,165,233,0.7)] transition hover:-translate-y-0.5">
                  Add Medical Details
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;
