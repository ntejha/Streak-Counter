import fetch from 'node-fetch'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({error:'Only POST'})
  const { days=0, title="habit" } = req.body

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY
  const GEMINI_API_URL = process.env.GEMINI_API_URL

  if (!GEMINI_API_KEY || !GEMINI_API_URL){
    return res.json({message:`Good job — ${days} days!`})
  }

  const prompt = `User streak "${title}" is ${days} days. Give a short warm motivational message.`

  try {
    const r = await fetch(GEMINI_API_URL,{
      method:'POST',
      headers:{
        'Content-Type':'application/json',
        'Authorization':`Bearer ${GEMINI_API_KEY}`
      },
      body:JSON.stringify({prompt,max_tokens:60})
    })
    const j = await r.json()
    const msg =
      j?.choices?.[0]?.text ||
      j?.output?.[0]?.content ||
      j?.generated_text ||
      `Nice work — ${days} days!`
    res.json({message:msg})
  } catch {
    res.json({message:`Great — ${days} days!`})
  }
}

