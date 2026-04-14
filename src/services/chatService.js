const fallbackResponses = {
  policy: 'You can view policy details in My Policies 我的保單 and tap View Details 查看保單.',
  claim: 'To submit a claim, go to Claims 索償 and complete the 3-step wizard.',
  doctor: 'Use Doctors & Clinics 醫生及診所 filters for district, specialty, clinic type, and language.',
  default: 'I can help with policy, claims, doctor search, rewards, and enrolment. 我可以協助保單、索償、醫生搜尋、獎賞及投保流程。',
};

export async function invokeLLM(message) {
  const text = message.toLowerCase();
  if (text.includes('policy') || text.includes('保單')) return fallbackResponses.policy;
  if (text.includes('claim') || text.includes('索償')) return fallbackResponses.claim;
  if (text.includes('doctor') || text.includes('醫生')) return fallbackResponses.doctor;

  // Mock Base44 Invoke LLM integration point.
  return fallbackResponses.default;
}
