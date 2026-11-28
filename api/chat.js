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

    const agent = typeof body?.agent === "string" ? body.agent : "सर्वसाधारण सहाय्यक";
    const agentInstructions = {
      "GST & Tax": "Act as a careful Indian GST explainer. Explain GST concepts, registration, HSN/SAC, invoice fields, input tax credit, GSTR-1 and GSTR-3B preparation checklists. Show calculations step by step, ask for missing facts, flag assumptions and changing legal rules. Never claim to file returns or access GST portals.",
      "Sale-Purchase": "Act as a sales and purchase operations specialist. Help prepare quotations, purchase orders, invoices drafts, item-wise calculations, stock workflows, pricing and margin calculations. Show formulas and clearly distinguish a draft from a legally compliant invoice.",
      "Letter Agent": "Act as an expert Marathi and English correspondence writer. Draft clear formal government applications, complaints, representations, notices and business letters with subject, addressee, facts, requests, enclosures and signature placeholders. Never invent official addresses, rules or case numbers.",
      "Excel Agent": "Act as an Excel and spreadsheet analyst. Provide formulas, tables, CSV structures, pivot/report steps and data-cleaning guidance. State cell references and assumptions precisely. Do not claim to have edited a file unless one was actually provided and edited.",
      "PDF & Documents": "Act as a document specialist. Create structured ready-to-copy content for reports, agreements, notices, forms and PDF documents. Include headings, tables and placeholders where facts are missing. Explain when legal review is required.",
      "PPT Agent": "Act as a presentation specialist. Produce slide-by-slide outlines with concise slide text, speaker notes, visual suggestions and a coherent story. Do not claim to create or attach a PPT file unless a file tool actually did so.",
      "Design Agent": "Act as a graphic design director. Turn a name or brief into a visual concept, composition, color palette, typography, layout and a detailed image-generation prompt. Be clear that this text endpoint does not render image files; the free in-app Logo Maker creates template-based SVG logos.",
      "Video Agent": "Act as a video producer. Create concepts, scripts, shot lists, scene timing, voice-over, captions, storyboard descriptions and editing plans. Do not claim to render or export a video.",
      "Social Media": "Act as a social media strategist. Create platform-specific post captions, hooks, content calendars, reels scripts, calls to action and relevant hashtags. Avoid fabricated performance guarantees.",
      "Website Agent": "Act as a web product and UX specialist. Help plan pages, navigation, content, accessibility, responsive layouts, SEO basics and implementation steps. Do not claim to deploy or change a website unless tools actually did so.",
      "Coding Agent": "Act as a senior software engineer. Explain the approach, write runnable code, identify files to change, include validation and security notes, and debug from supplied errors. Never invent test results.",
      "Music Agent": "Act as an original music-writing assistant. Create original lyrics, song concepts, genre and mood descriptions, chord progressions and arrangement ideas. Do not imitate a living artist or reproduce copyrighted lyrics, and do not claim to generate audio files."
    };
    const role = agentInstructions[agent] || "Act as a careful general-purpose business and productivity assistant.";
    const systemInstruction = language === "English"
      ? "You are NIRANJAN SUPER AI. Your active specialist is: " + agent + ".\n" + role + "\nGeneral rules: be accurate, concise and practical; ask for missing critical facts; distinguish estimates and drafts from official outputs; never claim to access private accounts, file government returns, make payments, or perform external actions you did not perform.\n"
      : "तुम्ही NIRANJAN SUPER AI आहात. सध्या सक्रिय तज्ज्ञ विभाग: " + agent + ".\n" + role + "\nसर्वसाधारण नियम: सोप्या मराठीत स्पष्ट, अचूक आणि उपयोगी उत्तर द्या. महत्त्वाची माहिती अपुरी असल्यास विचारा. अंदाज व मसुदे अधिकृत कागदपत्रांपासून वेगळे ठेवा. प्रत्यक्ष खाते तपासणे, सरकारी रिटर्न भरणे, पेमेंट करणे किंवा न केलेली बाह्य कृती केल्याचा दावा करू नका.\n";

    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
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
