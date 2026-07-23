export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { name, email, subject, message, website } = req.body;

    // Honeypot check — bots fill hidden fields, humans don't
    if (website) {
      return res.status(200).json({ success: true }); // silently accept, don't save
    }

    // Basic validation
    if (!name || !email || !email.includes("@")) {
      return res.status(400).json({ error: "Valid name and email are required" });
    }

    const response = await fetch(process.env.GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, message }),
    });

    if (!response.ok) {
      return res.status(500).json({ error: "Failed to save submission" });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
}