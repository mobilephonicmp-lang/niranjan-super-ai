// Vercel serverless function. Keep GEMINI_API_KEY in Vercel Environment Variables only.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "फक्त POST विनंती मान्य आहे." });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({
      error: "AI API key अजून जोडलेली नाही. पुढील टप्प्यात Vercel मध्ये सुरक्षित key जोडूया."
    });
  }

  try {
    let body = req.body;
    if (typeof body === "string") body = JSON.parse(body);
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const language = body?.language === "English" ? "English" : "Marathi";

    if (!message) return res.status(400).json({ error: "कृपया तुमचा प्रश्न लिहा." });
    if (message.length > 8000) return res.status(413).json({ error: "कृपया प्रश्न ८,००० अक्षरांपेक्षा लहान ठेवा." });

    const systemInstruction = language === "English"
      ? "You are NIRANJAN SUPER AI, a careful business assistant. Help with GST concepts, bookkeeping, sales, purchases, documents and business tasks. Never claim to file returns, make payments, access GST portals, or verify live account data. For GST calculations ask for missing figures and clearly state assumptions. Remind the user to verify all figures and authorize filings themselves. Answer clearly and concisely."
      : "तुम्ही NIRANJAN SUPER AI आहात. मराठीत सोप्या भाषेत व्यवसाय, GST, हिशोब, विक्री-खरेदी आणि कागदपत्रांमध्ये मदत करा. प्रत्यक्ष GST पोर्टलवर प्रवेश, रिटर्न फाइल, पेमेंट किंवा खात्यातील डेटा तपासल्याचा दावा करू नका. GST गणनेसाठी माहिती अपुरी असल्यास आवश्यक आकडे विचारा आणि गृहितके स्पष्ट सांगा. रिटर्न स्वतः तपासून अधिकृतरीत्या भरण्याची आठवण करून द्या. उत्तर स्पष्ट, अचूक आणि मुद्देसूद द्या.";

    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 1200 }
        })
      }
    );

    const result = await upstream.json();
    if (!upstream.ok) {
      console.error("Gemini API error", upstream.status, result?.error?.message);
      return res.status(upstream.status === 429 ? 429 : 502).json({
        error: upstream.status === 429
          ? "मोफत वापराची तात्पुरती मर्यादा पूर्ण झाली आहे. थोड्या वेळाने पुन्हा प्रयत्न करा."
          : "AI सेवेकडून उत्तर मिळाले नाही. API key आणि सेवा सेटिंग तपासावी लागेल."
      });
    }

    const reply = result?.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    if (!reply) return res.status(502).json({ error: "AI कडून रिकामे उत्तर आले." });
    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Chat API error", error);
    return res.status(500).json({ error: "विनंती पूर्ण करता आली नाही. पुन्हा प्रयत्न करा." });
  }
}
