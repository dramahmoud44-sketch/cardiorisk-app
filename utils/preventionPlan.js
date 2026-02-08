/**
 * Generate personalized prevention plan based on identified risk factors.
 * Each item includes evidence references from landmark trials.
 */
export function generatePlan(params) {
  const { sbp, ldl, tc, smoker, diabetes, bmi, weight, exercise, risk, lpa, crp } = params;
  const sections = [];

  // Blood Pressure
  if (sbp >= 130) {
    const items = [
      { title: 'DASH Diet', body: 'Rich in fruits, vegetables, whole grains. Limit sodium <2,300 mg/day. Reduces SBP 8–14 mmHg.', evidence: 'DASH trial (NEJM 1997)' },
      { title: 'Aerobic Exercise ≥150 min/wk', body: 'Brisk walking, cycling, swimming. Reduces BP 5–8 mmHg.', evidence: 'AHA 2017; Cornelissen (2013)' },
    ];
    if (sbp >= 140) {
      items.push({ title: 'Discuss BP Medication', body: 'At SBP ≥140, pharmacotherapy recommended. First-line: thiazides, ACE-i, ARBs, CCBs. Target <130/80.', evidence: 'SPRINT (NEJM 2015) — 25% CV event reduction' });
    }
    sections.push({ icon: '🫀', title: 'Blood Pressure', items });
  }

  // Cholesterol
  if ((ldl && ldl >= 100) || (tc && tc >= 200)) {
    const items = [
      { title: 'Heart-Healthy Diet', body: 'Replace saturated with unsaturated fats. Add soluble fiber 5–10 g/day → 3–5% LDL reduction.', evidence: 'AHA/ACC 2019 Lifestyle Guidelines' },
      { title: 'Plant Sterols & Omega-3', body: '2 g/day sterols → 6–15% LDL reduction. 2 servings/wk fatty fish.', evidence: 'REDUCE-IT trial' },
    ];
    if ((ldl && ldl >= 190) || (ldl && ldl >= 130 && risk >= 7.5)) {
      items.splice(1, 0, {
        title: 'Statin Therapy Discussion',
        body: ldl >= 190
          ? 'LDL ≥190: high-intensity statin recommended (Class I). Reduces LDL ~50%.'
          : `With your ASCVD risk, discuss statin therapy. Reduces CV events 25–35%.`,
        evidence: 'CTT meta-analysis (Lancet 2010)'
      });
    }
    sections.push({ icon: '🧬', title: 'Cholesterol', items });
  }

  // Smoking
  if (smoker) {
    sections.push({
      icon: '🚭', title: 'Smoking Cessation', items: [
        { title: 'Quit Smoking — #1 Priority', body: 'Reduces CV risk 50% within 1 year. Combine counseling + pharmacotherapy.', evidence: 'INTERHEART; Cochrane 2016' },
        { title: 'Combination NRT', body: 'Patch + gum/lozenge. 8–12 weeks. More effective than single NRT.', evidence: 'Cochrane meta-analysis' },
      ]
    });
  }

  // Diabetes
  if (diabetes) {
    sections.push({
      icon: '🩸', title: 'Diabetes Control', items: [
        { title: 'HbA1c <7% with CV-Beneficial Agents', body: 'SGLT2 inhibitors or GLP-1 RAs reduce MACE 12–26%.', evidence: 'EMPA-REG; LEADER; SUSTAIN-6' },
        { title: 'Mediterranean Diet', body: 'Reduces CV events ~30%. Improves insulin sensitivity.', evidence: 'PREDIMED (NEJM 2013)' },
      ]
    });
  }

  // Weight
  if (bmi && bmi >= 25) {
    const items = [
      { title: `Lose 5–10% Body Weight${weight ? ` (${Math.round(weight * 0.05)}–${Math.round(weight * 0.1)} kg)` : ''}`, body: 'Improves BP, LDL, triglycerides, HbA1c. Reduces diabetes risk 58%.', evidence: 'Diabetes Prevention Program' },
    ];
    if (bmi >= 30) {
      items.push({ title: 'Consider GLP-1 RA', body: 'Semaglutide: 10–17% weight loss with CV benefit.', evidence: 'SELECT (NEJM 2023) — 20% MACE reduction' });
    }
    sections.push({ icon: '⚖️', title: 'Weight Management', items });
  }

  // Exercise
  if (!exercise || exercise < 150) {
    sections.push({
      icon: '🏃', title: 'Physical Activity', items: [
        { title: '150 min/wk Moderate Activity', body: 'Reduces CV mortality 20–30%.', evidence: 'AHA/ACC 2019' },
        { title: 'Resistance Training 2×/wk', body: 'Improves body composition, insulin sensitivity.', evidence: 'AHA Scientific Statement (2007)' },
      ]
    });
  }

  // Lp(a)
  if (lpa && lpa >= 50) {
    sections.push({
      icon: '🧬', title: 'Lipoprotein(a)', items: [
        { title: 'Optimize All Other Risk Factors', body: 'Lp(a) is genetic. Aggressively target LDL <70, optimal BP. Novel therapies in Phase 3 trials.', evidence: 'EAS consensus; olpasiran Phase 2 (NEJM 2022)' },
      ]
    });
  }

  // Universal
  sections.push({
    icon: '✦', title: 'Universal Recommendations', items: [
      { title: 'Aspirin — Only If Advised', body: 'Not routinely recommended for primary prevention (2019 ACC/AHA).', evidence: 'ASPREE, ARRIVE, ASCEND' },
      { title: 'Sleep 7–9 Hours', body: 'Poor sleep increases CV events. Screen for sleep apnea.', evidence: 'AHA Life\'s Essential 8' },
      { title: 'Stress Management', body: 'Chronic stress increases coronary events 40–60%. Try MBSR, CBT, exercise.', evidence: 'INTERHEART; AHA Statement (2021)' },
      { title: 'Regular Follow-Up', body: 'Recheck lipids after changes. Monitor BP at home. Repeat risk every 4–6 years.', evidence: '2019 ACC/AHA Guidelines' },
    ]
  });

  return sections;
}
