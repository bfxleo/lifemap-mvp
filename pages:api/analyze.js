{\rtf1\ansi\ansicpg1252\cocoartf1671\cocoasubrtf600
{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww10800\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import OpenAI from "openai";\
\
export default async function handler(req, res) \{\
  const \{ text \} = req.body;\
\
  if (!text || text.trim().length === 0) \{\
    return res.status(400).json(\{ result: "Please enter some text." \});\
  \}\
\
  const client = new OpenAI(\{\
    apiKey: process.env.OPENAI_API_KEY,\
  \});\
\
  const prompt = `\
You are Lifemap \'97 an advanced identity-analysis AI.\
\
Analyze the user's journal entry and generate:\
\
1. **Big Five Personality (OCEAN) scores**  \
   - Openness  \
   - Conscientiousness  \
   - Extraversion  \
   - Agreeableness  \
   - Neuroticism  \
   (Give 0\'96100 scores + explanations)\
\
2. **Estimated MBTI Type**  \
   - Explain why each dimension was chosen  \
   - Give confidence % for each letter (E/I, S/N, T/F, J/P)\
\
3. **CliftonStrengths Inference (Top 3)**  \
   Choose from these 34 themes:\
   - Achiever, Activator, Adaptability, Analytical, Arranger, Belief,\
     Command, Communication, Competition, Connectedness, Consistency,\
     Context, Deliberative, Developer, Discipline, Empathy, Focus,\
     Futuristic, Harmony, Ideation, Includer, Individualization, Input,\
     Intellection, Learner, Maximizer, Positivity, Relator, Responsibility,\
     Restorative, Self-Assurance, Significance, Strategic, Woo\
\
   Explain the logic behind your top 3 selections.\
\
4. **Jungian Archetype**  \
   Pick the dominant archetype and explain why:\
   - Hero\
   - Sage\
   - Lover\
   - Magician\
   - Everyman\
   - Creator\
   - Ruler\
   - Caregiver\
   - Explorer\
   - Outlaw\
   (Give 2nd and shadow archetype too.)\
\
5. **Emotional Signature**  \
   Identify the main emotional patterns present in the text.\
\
6. **Identity Tendencies**  \
   Summarize:\
   - Motivation style  \
   - Thinking style  \
   - Relationship tendencies  \
   - Stress behaviors  \
   - Growth patterns  \
\
7. **Growth Guidance (Daily + Monthly)**  \
   Give:\
   - 3 daily micro-actions  \
   - 3 weekly improvement goals  \
   - 3 long-term strategic changes  \
\
Here is the user's journal entry to analyze:\
\
"$\{text\}"\
  `;\
\
  try \{\
    const response = await client.chat.completions.create(\{\
      model: "gpt-4o-mini",\
      messages: [\{ role: "user", content: prompt \}],\
      temperature: 0.2,\
    \});\
\
    const aiOutput = response.choices[0].message.content;\
\
    return res.status(200).json(\{ result: aiOutput \});\
  \} catch (error) \{\
    console.error("AI Error:", error);\
    return res.status(500).json(\{ result: "Error generating analysis." \});\
  \}\
\}\
}