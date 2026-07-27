export interface ThinkPrompt {
  id: string
  hindi: string
}

export const thinkInEnglishPrompts: ThinkPrompt[] = [
  { id: '1', hindi: 'मुझे बहुत भूख लगी है।' },
  { id: '2', hindi: 'क्या तुम मेरे साथ चलोगे?' },
  { id: '3', hindi: 'आज मौसम बहुत अच्छा है।' },
  { id: '4', hindi: 'मैं कल दफ्तर नहीं जाऊंगा।' },
  { id: '5', hindi: 'यह किताब मुझे बहुत पसंद आई।' },
  { id: '6', hindi: 'क्या आप मेरी मदद कर सकते हैं?' },
  { id: '7', hindi: 'मुझे लगता है कि यह सही फैसला नहीं है।' },
  { id: '8', hindi: 'हमें समय पर पहुंचना चाहिए।' },
  { id: '9', hindi: 'मैंने कभी विदेश यात्रा नहीं की।' },
  { id: '10', hindi: 'वह हमेशा देर से आता है।' },
  { id: '11', hindi: 'अगर बारिश हुई तो हम घर पर रहेंगे।' },
  { id: '12', hindi: 'मुझे नहीं पता कि उसने ऐसा क्यों कहा।' },
  { id: '13', hindi: 'क्या तुमने अपना काम पूरा कर लिया है?' },
  { id: '14', hindi: 'मैं इस प्रोजेक्ट को अगले हफ्ते तक खत्म कर दूंगा।' },
  { id: '15', hindi: 'उसकी बात सुनकर मुझे बहुत खुशी हुई।' },
  { id: '16', hindi: 'अगर मुझे मौका मिले तो मैं विदेश में पढ़ना चाहूंगा।' },
  { id: '17', hindi: 'तुम्हें अपनी सेहत का ध्यान रखना चाहिए।' },
  { id: '18', hindi: 'मुझे यकीन नहीं है कि यह काम करेगा या नहीं।' },
  { id: '19', hindi: 'हम पिछले साल गोवा गए थे।' },
  { id: '20', hindi: 'क्या तुम मुझे इस सवाल का जवाब दे सकते हो?' },
]

export function getRandomPrompt(excludeId?: string): ThinkPrompt {
  const pool = excludeId
    ? thinkInEnglishPrompts.filter((p) => p.id !== excludeId)
    : thinkInEnglishPrompts
  const index = Math.floor(Math.random() * pool.length)
  return pool[index] ?? thinkInEnglishPrompts[0]!
}
