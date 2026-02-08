import { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { calculateASCVD, getRiskCategory } from '../utils/ascvd';
import { analyzeRiskFactors } from '../utils/riskFactors';
import { generatePlan } from '../utils/preventionPlan';

const C = {
  bg: '#faf8f5', card: '#fff', border: '#e5ddd3', input: '#f8f6f3',
  text: '#2c2418', textSec: '#6b5d4f', textDim: '#9b8e7e',
  accent: '#c0392b', green: '#27ae60', yellow: '#f39c12', orange: '#e67e22', blue: '#2980b9',
};

const RF_COLORS = {
  high: { bg: 'rgba(192,57,43,0.08)', border: 'rgba(192,57,43,0.2)' },
  mod: { bg: 'rgba(243,156,18,0.08)', border: 'rgba(243,156,18,0.2)' },
  low: { bg: 'rgba(39,174,96,0.08)', border: 'rgba(39,174,96,0.2)' },
};

export default function ResultsScreen() {
  const router = useRouter();
  const { data } = useLocalSearchParams();

  const results = useMemo(() => {
    if (!data) return null;
    const p = JSON.parse(data);
    const bmi = (p.height && p.weight) ? p.weight / ((p.height / 100) ** 2) : null;

    const risk = calculateASCVD({
      age: p.age, sex: p.sex, race: p.race,
      totalCholesterol: p.tc, hdl: p.hdl, systolicBP: p.sbp,
      bpTreated: p.bpMed, smoker: p.smoker, diabetes: p.diabetes,
    });

    if (risk === null) return null;

    const category = getRiskCategory(risk);

    const factors = analyzeRiskFactors({
      age: p.age, sex: p.sex, sbp: p.sbp, ldl: p.ldl, hdl: p.hdl,
      trig: p.trig, smoker: p.smoker, diabetes: p.diabetes,
      hba1c: p.hba1c, bmi, weight: p.weight, exercise: p.exercise,
      famhx: p.famhx, crp: p.crp, lpa: p.lpa, cac: p.cac,
    });

    const plan = generatePlan({
      sbp: p.sbp, ldl: p.ldl, tc: p.tc, smoker: p.smoker,
      diabetes: p.diabetes, bmi, weight: p.weight,
      exercise: p.exercise, risk, lpa: p.lpa, crp: p.crp,
    });

    return { risk, category, factors, plan, sex: p.sex, race: p.race };
  }, [data]);

  if (!results) {
    return (
      <View style={[s.center, { flex: 1, backgroundColor: C.bg }]}>
        <Text style={{ color: C.textSec }}>No data. Please go back and fill in the form.</Text>
      </View>
    );
  }

  const { risk, category, factors, plan, sex, race } = results;
  const nHigh = factors.filter(f => f.level === 'high').length;
  const nMod = factors.filter(f => f.level === 'mod').length;

  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.container}>

      {/* Score Card */}
      <View style={[s.scoreCard, { borderBottomColor: category.color }]}>
        <Text style={s.scoreName}>10-YEAR ASCVD RISK</Text>
        <Text style={[s.scoreValue, { color: category.color }]}>{risk.toFixed(1)}%</Text>
        <Text style={s.scoreLabel}>{category.label}</Text>
        <Text style={s.scoreDesc}>
          Estimated 10-year risk of first atherosclerotic cardiovascular event (MI, CHD death, or stroke).
        </Text>
        <View style={s.scoreNote}>
          <Text style={s.scoreNoteText}>
            ACC/AHA Pooled Cohort Equations (Goff 2014), full Table A coefficients for{' '}
            {sex === 'male' ? 'men' : 'women'} ({race === 'aa' ? 'African American' : 'White/Other'}).
          </Text>
        </View>
      </View>

      {/* Summary */}
      <View style={s.summaryBar}>
        <Text style={s.summaryTitle}>♥ Risk Summary</Text>
        <Text style={s.summaryText}>
          {risk < 5
            ? 'Low risk. Continue heart-healthy habits.'
            : risk < 7.5
            ? 'Borderline risk. Focus on lifestyle. Risk enhancers may guide statin decisions.'
            : risk < 20
            ? 'Intermediate risk. Lifestyle changes essential. Discuss statin therapy with your physician.'
            : 'High risk. Aggressive multifactorial management strongly recommended.'}
        </Text>
        <Text style={s.summaryMeta}>
          {nHigh} high-risk · {nMod} moderate-risk factors identified
        </Text>
      </View>

      {/* Risk Factors */}
      <View style={s.card}>
        <Text style={s.cardTitle}>📋  Your Risk Factors</Text>
        {factors.map((f, i) => {
          const colors = RF_COLORS[f.level] || RF_COLORS.mod;
          return (
            <View key={i} style={[s.rfItem, { backgroundColor: colors.bg, borderColor: colors.border }]}>
              <Text style={s.rfIcon}>{f.icon}</Text>
              <View style={s.rfContent}>
                <Text style={s.rfTitle}>{f.title}</Text>
                <Text style={s.rfDetail}>{f.detail}</Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Prevention Plan */}
      <View style={s.card}>
        <Text style={s.cardTitle}>✦  Your Prevention Plan</Text>
        <Text style={s.cardDesc}>Evidence-based interventions targeting your risk factors.</Text>

        {plan.map((section, si) => (
          <View key={si} style={s.planSection}>
            <View style={s.planHeader}>
              <Text style={s.planIcon}>{section.icon}</Text>
              <Text style={s.planSectionTitle}>{section.title}</Text>
            </View>
            {section.items.map((item, ii) => (
              <View key={ii} style={s.planItem}>
                <Text style={s.planItemTitle}>{item.title}</Text>
                <Text style={s.planItemBody}>{item.body}</Text>
                {item.evidence ? <Text style={s.planEvidence}>{item.evidence}</Text> : null}
              </View>
            ))}
          </View>
        ))}
      </View>

      {/* Back button */}
      <TouchableOpacity style={s.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
        <Text style={s.backBtnText}>← Recalculate</Text>
      </TouchableOpacity>

      <Text style={s.footer}>
        Goff DC Jr et al. Circulation 2014;129(suppl 2):S49-S73.{'\n'}
        For educational purposes only. Not medical advice.
      </Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: C.bg },
  container: { padding: 20, paddingBottom: 60 },
  center: { alignItems: 'center', justifyContent: 'center' },

  scoreCard: { backgroundColor: C.card, borderRadius: 14, padding: 28, alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: C.border, borderBottomWidth: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  scoreName: { fontSize: 11, fontWeight: '700', letterSpacing: 1.5, color: C.textDim, marginBottom: 8 },
  scoreValue: { fontSize: 52, fontWeight: '800', marginBottom: 2 },
  scoreLabel: { fontSize: 16, fontWeight: '600', color: C.textSec, marginBottom: 8 },
  scoreDesc: { fontSize: 12, color: C.textDim, textAlign: 'center', lineHeight: 18 },
  scoreNote: { marginTop: 12, backgroundColor: C.input, borderRadius: 8, padding: 12 },
  scoreNoteText: { fontSize: 11, color: C.textDim, lineHeight: 16 },

  summaryBar: { backgroundColor: '#2c2418', borderRadius: 14, padding: 24, marginBottom: 16 },
  summaryTitle: { fontSize: 17, fontWeight: '700', color: '#f5f0ea', marginBottom: 6 },
  summaryText: { fontSize: 14, color: '#c4b8a8', lineHeight: 21 },
  summaryMeta: { fontSize: 12, color: '#9b8e7e', marginTop: 8 },

  card: { backgroundColor: C.card, borderRadius: 14, padding: 22, marginBottom: 16, borderWidth: 1, borderColor: C.border },
  cardTitle: { fontSize: 18, fontWeight: '700', color: C.text, marginBottom: 14 },
  cardDesc: { fontSize: 13, color: C.textSec, marginBottom: 14, marginTop: -6 },

  rfItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 14, borderRadius: 10, borderWidth: 1, marginBottom: 10 },
  rfIcon: { fontSize: 18, marginTop: 1 },
  rfContent: { flex: 1 },
  rfTitle: { fontSize: 14, fontWeight: '600', color: C.text, marginBottom: 2 },
  rfDetail: { fontSize: 13, color: C.textSec, lineHeight: 19 },

  planSection: { marginBottom: 20 },
  planHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10, paddingBottom: 8, borderBottomWidth: 2, borderBottomColor: C.border },
  planIcon: { fontSize: 20 },
  planSectionTitle: { fontSize: 16, fontWeight: '700', color: C.text },
  planItem: { backgroundColor: C.input, borderRadius: 10, padding: 16, marginBottom: 8, borderLeftWidth: 3, borderLeftColor: C.accent },
  planItemTitle: { fontSize: 14, fontWeight: '600', color: C.text, marginBottom: 4 },
  planItemBody: { fontSize: 13, color: C.textSec, lineHeight: 19 },
  planEvidence: { fontSize: 11, color: C.textDim, fontStyle: 'italic', marginTop: 6 },

  backBtn: { backgroundColor: C.card, borderWidth: 1.5, borderColor: C.border, borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  backBtnText: { fontSize: 15, fontWeight: '600', color: C.textSec },

  footer: { textAlign: 'center', fontSize: 11, color: C.textDim, marginTop: 24, lineHeight: 17 },
});
