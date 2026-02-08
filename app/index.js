import { useState, useCallback } from 'react';
import {
  View, Text, ScrollView, TextInput, TouchableOpacity,
  StyleSheet, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';

const COLORS = {
  bg: '#faf8f5', card: '#ffffff', input: '#f8f6f3',
  border: '#e5ddd3', borderFocus: '#c4a882',
  text: '#2c2418', textSec: '#6b5d4f', textDim: '#9b8e7e',
  accent: '#c0392b', accentLight: 'rgba(192,57,43,0.08)',
  green: '#27ae60', blue: '#2980b9',
};

function ToggleGroup({ options, value, onChange }) {
  return (
    <View style={s.toggleRow}>
      {options.map((opt) => (
        <TouchableOpacity
          key={opt.value}
          style={[s.toggleBtn, value === opt.value && s.toggleActive]}
          onPress={() => onChange(opt.value)}
        >
          <Text style={[s.toggleText, value === opt.value && s.toggleTextActive]}>
            {opt.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function Field({ label, hint, children }) {
  return (
    <View style={s.field}>
      <Text style={s.label}>
        {label} {hint ? <Text style={s.hint}>{hint}</Text> : null}
      </Text>
      {children}
    </View>
  );
}

function NumInput({ value, onChange, placeholder }) {
  return (
    <TextInput
      style={s.input}
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={COLORS.textDim}
      keyboardType="numeric"
    />
  );
}

export default function InputScreen() {
  const router = useRouter();

  const [age, setAge] = useState('');
  const [sex, setSex] = useState(null);
  const [race, setRace] = useState(null);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [sbp, setSbp] = useState('');
  const [tc, setTc] = useState('');
  const [hdl, setHdl] = useState('');
  const [ldl, setLdl] = useState('');
  const [trig, setTrig] = useState('');
  const [bpMed, setBpMed] = useState(null);
  const [diabetes, setDiabetes] = useState(null);
  const [smoker, setSmoker] = useState(null);
  const [famhx, setFamhx] = useState(null);
  const [exercise, setExercise] = useState('');
  const [hba1c, setHba1c] = useState('');
  const [crp, setCrp] = useState('');
  const [lpa, setLpa] = useState('');
  const [cac, setCac] = useState('');

  const handleCalculate = useCallback(() => {
    if (!age || !sex || !race || !tc || !hdl || !sbp || bpMed === null || diabetes === null || smoker === null) {
      Alert.alert('Missing Fields', 'Please fill in all required fields: Age, Sex, Race, Total Cholesterol, HDL, Systolic BP, BP medication, Diabetes, and Smoking status.');
      return;
    }
    const ageNum = parseFloat(age);
    if (ageNum < 40 || ageNum > 79) {
      Alert.alert('Age Range', 'The Pooled Cohort Equations are validated for ages 40–79.');
      return;
    }

    const params = {
      age: parseFloat(age),
      sex,
      race,
      height: height ? parseFloat(height) : null,
      weight: weight ? parseFloat(weight) : null,
      sbp: parseFloat(sbp),
      tc: parseFloat(tc),
      hdl: parseFloat(hdl),
      ldl: ldl ? parseFloat(ldl) : null,
      trig: trig ? parseFloat(trig) : null,
      bpMed: bpMed === 'yes',
      diabetes: diabetes === 'yes',
      smoker: smoker === 'yes',
      famhx: famhx === 'yes',
      exercise: exercise ? parseFloat(exercise) : null,
      hba1c: hba1c ? parseFloat(hba1c) : null,
      crp: crp ? parseFloat(crp) : null,
      lpa: lpa ? parseFloat(lpa) : null,
      cac: cac ? parseFloat(cac) : null,
    };

    router.push({ pathname: '/results', params: { data: JSON.stringify(params) } });
  }, [age, sex, race, tc, hdl, sbp, ldl, trig, bpMed, diabetes, smoker, famhx, exercise, hba1c, crp, lpa, cac, height, weight, router]);

  const yesNo = [{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }];

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={s.scroll} contentContainerStyle={s.container}>

        {/* Hero */}
        <View style={s.hero}>
          <View style={s.heroIcon}><Text style={s.heroIconText}>♥</Text></View>
          <Text style={s.heroTitle}>Cardio<Text style={{ color: COLORS.accent }}>Risk</Text></Text>
          <Text style={s.heroSub}>ACC/AHA Pooled Cohort Equations{'\n'}10-Year ASCVD Risk Assessment</Text>
          <View style={s.disclaimerBadge}>
            <Text style={s.disclaimerText}>⚠ Educational use — consult your physician</Text>
          </View>
        </View>

        {/* Demographics */}
        <View style={s.card}>
          <Text style={s.cardTitle}>👤  Demographics</Text>
          <Text style={s.cardDesc}>Required by the Pooled Cohort Equations (ages 40–79).</Text>

          <Field label="Age" hint="(40–79)">
            <NumInput value={age} onChange={setAge} placeholder="e.g. 55" />
          </Field>

          <Field label="Sex">
            <ToggleGroup options={[{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }]} value={sex} onChange={setSex} />
          </Field>

          <Field label="Race" hint="(PCE validated for White & African American)">
            <ToggleGroup options={[{ label: 'White / Other', value: 'white' }, { label: 'African American', value: 'aa' }]} value={race} onChange={setRace} />
          </Field>

          <View style={s.row}>
            <View style={s.halfField}>
              <Field label="Height" hint="(cm)">
                <NumInput value={height} onChange={setHeight} placeholder="175" />
              </Field>
            </View>
            <View style={s.halfField}>
              <Field label="Weight" hint="(kg)">
                <NumInput value={weight} onChange={setWeight} placeholder="82" />
              </Field>
            </View>
          </View>
        </View>

        {/* BP & Lipids */}
        <View style={s.card}>
          <Text style={s.cardTitle}>🩺  Blood Pressure & Lipids</Text>

          <Field label="Systolic BP" hint="(mmHg)">
            <NumInput value={sbp} onChange={setSbp} placeholder="e.g. 120" />
          </Field>

          <View style={s.row}>
            <View style={s.halfField}>
              <Field label="Total Cholesterol" hint="(mg/dL)">
                <NumInput value={tc} onChange={setTc} placeholder="213" />
              </Field>
            </View>
            <View style={s.halfField}>
              <Field label="HDL" hint="(mg/dL)">
                <NumInput value={hdl} onChange={setHdl} placeholder="50" />
              </Field>
            </View>
          </View>

          <View style={s.row}>
            <View style={s.halfField}>
              <Field label="LDL" hint="(mg/dL, optional)">
                <NumInput value={ldl} onChange={setLdl} placeholder="130" />
              </Field>
            </View>
            <View style={s.halfField}>
              <Field label="Triglycerides" hint="(optional)">
                <NumInput value={trig} onChange={setTrig} placeholder="150" />
              </Field>
            </View>
          </View>
        </View>

        {/* Medical History */}
        <View style={s.card}>
          <Text style={s.cardTitle}>🫀  Medical History</Text>

          <Field label="On BP medication?">
            <ToggleGroup options={yesNo} value={bpMed} onChange={setBpMed} />
          </Field>
          <Field label="Diabetes?">
            <ToggleGroup options={yesNo} value={diabetes} onChange={setDiabetes} />
          </Field>
          <Field label="Current smoker?">
            <ToggleGroup options={yesNo} value={smoker} onChange={setSmoker} />
          </Field>
          <Field label="Family history of early CVD?" hint="(risk enhancer)">
            <ToggleGroup options={yesNo} value={famhx} onChange={setFamhx} />
          </Field>
          <Field label="Exercise" hint="(min/week)">
            <NumInput value={exercise} onChange={setExercise} placeholder="e.g. 90" />
          </Field>
          <Field label="HbA1c" hint="(%, optional)">
            <NumInput value={hba1c} onChange={setHba1c} placeholder="6.5" />
          </Field>
        </View>

        {/* Advanced */}
        <View style={s.card}>
          <Text style={s.cardTitle}>🧪  Advanced Markers</Text>
          <Text style={s.cardDesc}>Risk enhancers — not part of the PCE formula itself.</Text>
          <Field label="hs-CRP" hint="(mg/L)">
            <NumInput value={crp} onChange={setCrp} placeholder="2.0" />
          </Field>
          <Field label="Lp(a)" hint="(nmol/L)">
            <NumInput value={lpa} onChange={setLpa} placeholder="50" />
          </Field>
          <Field label="CAC Score" hint="(Agatston)">
            <NumInput value={cac} onChange={setCac} placeholder="0" />
          </Field>
        </View>

        <TouchableOpacity style={s.calcBtn} onPress={handleCalculate} activeOpacity={0.8}>
          <Text style={s.calcBtnText}>Calculate ASCVD Risk & Plan</Text>
        </TouchableOpacity>

        <Text style={s.footer}>
          Pooled Cohort Equations — Goff DC Jr et al.{'\n'}
          Circulation 2014;129(suppl 2):S49-S73
        </Text>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.bg },
  container: { padding: 20, paddingBottom: 60 },
  hero: { alignItems: 'center', paddingVertical: 28, marginBottom: 8 },
  heroIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: COLORS.accent, alignItems: 'center', justifyContent: 'center', marginBottom: 14, shadowColor: COLORS.accent, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 6 },
  heroIconText: { fontSize: 26, color: '#fff' },
  heroTitle: { fontSize: 32, fontWeight: '800', color: COLORS.text, marginBottom: 6 },
  heroSub: { fontSize: 14, color: COLORS.textSec, textAlign: 'center', lineHeight: 20 },
  disclaimerBadge: { marginTop: 14, backgroundColor: 'rgba(243,156,18,0.08)', borderWidth: 1, borderColor: 'rgba(243,156,18,0.2)', borderRadius: 50, paddingHorizontal: 16, paddingVertical: 6 },
  disclaimerText: { fontSize: 11, color: COLORS.textSec, fontWeight: '500' },
  card: { backgroundColor: COLORS.card, borderRadius: 14, padding: 22, marginBottom: 16, borderWidth: 1, borderColor: COLORS.border, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  cardDesc: { fontSize: 13, color: COLORS.textSec, marginBottom: 16 },
  field: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.textSec, marginBottom: 6 },
  hint: { fontSize: 11, fontWeight: '400', color: COLORS.textDim },
  input: { backgroundColor: COLORS.input, borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 10, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: COLORS.text },
  row: { flexDirection: 'row', gap: 12 },
  halfField: { flex: 1 },
  toggleRow: { flexDirection: 'row', gap: 8 },
  toggleBtn: { flex: 1, paddingVertical: 11, borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 10, backgroundColor: COLORS.input, alignItems: 'center' },
  toggleActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  toggleText: { fontSize: 14, fontWeight: '500', color: COLORS.textSec },
  toggleTextActive: { color: '#fff' },
  calcBtn: { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 8, shadowColor: COLORS.accent, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.25, shadowRadius: 10, elevation: 4 },
  calcBtnText: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
  footer: { textAlign: 'center', fontSize: 11, color: COLORS.textDim, marginTop: 24, lineHeight: 17 },
});
