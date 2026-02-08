/**
 * Analyze individual risk factors based on clinical guidelines.
 * Returns array of { level, icon, title, detail } objects.
 */
export function analyzeRiskFactors(params) {
  const { age, sex, sbp, ldl, hdl, trig, smoker, diabetes, hba1c, bmi, weight, exercise, famhx, crp, lpa, cac } = params;
  const factors = [];

  // Blood Pressure
  if (sbp >= 140) {
    factors.push({ level: 'high', icon: '🔴', title: 'Hypertension Stage 2', detail: `SBP ${sbp} mmHg exceeds 140. Single largest modifiable CV risk factor.` });
  } else if (sbp >= 130) {
    factors.push({ level: 'mod', icon: '🟡', title: 'Elevated BP (Stage 1)', detail: `SBP ${sbp} mmHg is above optimal target of <130.` });
  } else if (sbp && sbp < 120) {
    factors.push({ level: 'low', icon: '🟢', title: 'BP — Optimal', detail: `SBP ${sbp} mmHg is in normal range.` });
  }

  // LDL
  if (ldl) {
    if (ldl >= 190) factors.push({ level: 'high', icon: '🔴', title: 'Very High LDL (≥190)', detail: `LDL ${ldl} — high-intensity statin recommended (Class I).` });
    else if (ldl >= 160) factors.push({ level: 'high', icon: '🔴', title: 'High LDL', detail: `LDL ${ldl} mg/dL accelerates atherosclerosis.` });
    else if (ldl >= 130) factors.push({ level: 'mod', icon: '🟡', title: 'Borderline High LDL', detail: `LDL ${ldl} — above optimal (<100, or <70 for high-risk).` });
    else if (ldl < 100) factors.push({ level: 'low', icon: '🟢', title: 'LDL — Optimal', detail: `LDL ${ldl} mg/dL is in optimal range.` });
  }

  // HDL
  if (hdl && hdl < 40) factors.push({ level: 'high', icon: '🔴', title: 'Low HDL', detail: `HDL ${hdl} mg/dL is dangerously low.` });
  else if (hdl && hdl < 50 && sex === 'female') factors.push({ level: 'mod', icon: '🟡', title: 'Suboptimal HDL', detail: `HDL ${hdl} — below ideal ≥50 for women.` });
  else if (hdl && hdl >= 60) factors.push({ level: 'low', icon: '🟢', title: 'HDL — Protective', detail: `HDL ${hdl} mg/dL is excellent.` });

  // Triglycerides
  if (trig && trig >= 200) factors.push({ level: 'mod', icon: '🟡', title: 'Elevated Triglycerides', detail: `Trig ${trig} mg/dL (target <150).` });

  // Smoking
  if (smoker) factors.push({ level: 'high', icon: '🔴', title: 'Active Smoking', detail: 'Doubles CV risk. Damages endothelium, promotes clotting.' });

  // Diabetes
  if (diabetes) {
    const note = hba1c ? ` HbA1c: ${hba1c}%${hba1c > 7 ? ' (above target)' : ' (controlled)'}.` : '';
    factors.push({ level: 'high', icon: '🔴', title: 'Diabetes', detail: `Major independent risk factor.${note}` });
  }

  // BMI
  if (bmi && bmi >= 30) factors.push({ level: 'high', icon: '🔴', title: `Obesity (BMI ${bmi.toFixed(1)})`, detail: 'Increases risk via insulin resistance, inflammation.' });
  else if (bmi && bmi >= 25) factors.push({ level: 'mod', icon: '🟡', title: `Overweight (BMI ${bmi.toFixed(1)})`, detail: 'Modestly increases CV risk.' });

  // Exercise
  if (exercise !== null && exercise !== undefined && exercise < 150) {
    factors.push({ level: 'mod', icon: '🟡', title: 'Insufficient Exercise', detail: `${exercise} min/wk — target ≥150 min/wk.` });
  } else if (exercise !== null && exercise !== undefined && exercise >= 150) {
    factors.push({ level: 'low', icon: '🟢', title: 'Exercise — On Target', detail: `${exercise} min/wk meets guidelines.` });
  }

  // Risk enhancers
  if (famhx) factors.push({ level: 'mod', icon: '🟡', title: 'Family History of Early CVD', detail: 'Risk enhancer (2019 ACC/AHA). Non-modifiable.' });
  if (crp && crp >= 2) factors.push({ level: 'mod', icon: '🟡', title: `Elevated hs-CRP (${crp})`, detail: 'Risk enhancer. Indicates inflammation.' });
  if (lpa && lpa >= 50) factors.push({ level: 'high', icon: '🔴', title: `Elevated Lp(a) (${lpa})`, detail: 'Genetic independent risk factor.' });
  if (cac !== null && cac !== undefined) {
    if (cac > 100) factors.push({ level: 'high', icon: '🔴', title: `High CAC (${cac})`, detail: 'Established atherosclerosis.' });
    else if (cac > 0) factors.push({ level: 'mod', icon: '🟡', title: `Mild CAC (${cac})`, detail: 'Early plaque detected.' });
    else factors.push({ level: 'low', icon: '🟢', title: 'CAC = 0', detail: 'Favorable. May defer statin if borderline risk.' });
  }

  return factors;
}
