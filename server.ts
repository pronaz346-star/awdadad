import express from "express";
import { google } from "googleapis";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(cors());

// Health check for Vercel
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API Routes
app.post("/api/rsvp", async (req, res) => {
  const { firstName, lastName, email, phone } = req.body;
  const timestamp = new Date().toLocaleString();

  console.log("New RSVP received:", { firstName, lastName, email, phone });

  // Fallback: Log to local CSV file (Note: This won't persist on Vercel serverless)
  const csvLine = `"${timestamp}","${firstName}","${lastName}","${email}","${phone}"\n`;
  const csvPath = path.join(process.cwd(), "registrations.csv");
  
  try {
    if (!fs.existsSync(csvPath)) {
      fs.writeFileSync(csvPath, "Timestamp,First Name,Last Name,Email,Phone\n");
    }
    fs.appendFileSync(csvPath, csvLine);
  } catch (e) {
    console.log("Local CSV logging skipped (likely read-only filesystem)");
  }

  // Google Sheets Integration
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  let privateKey = process.env.GOOGLE_PRIVATE_KEY;

  let googleSheetsStatus = "Not configured";

  if (privateKey) {
    // 1. Remove any surrounding quotes
    privateKey = privateKey.trim().replace(/^["']|["']$/g, '');
    
    // 2. Replace literal \n with actual newlines
    privateKey = privateKey.replace(/\\n/g, '\n');
    
    // 3. Ensure it has the correct headers
    if (!privateKey.includes("-----BEGIN PRIVATE KEY-----")) {
      if (privateKey.includes("-----BEGIN")) {
         privateKey = privateKey.replace(/-----BEGIN [A-Z ]+-----/, "-----BEGIN PRIVATE KEY-----");
         privateKey = privateKey.replace(/-----END [A-Z ]+-----/, "-----END PRIVATE KEY-----");
      } else {
         const cleanKey = privateKey.replace(/\s/g, '');
         privateKey = `-----BEGIN PRIVATE KEY-----\n${cleanKey}\n-----END PRIVATE KEY-----\n`;
      }
    }
    
    const header = "-----BEGIN PRIVATE KEY-----";
    const footer = "-----END PRIVATE KEY-----";
    
    if (privateKey.includes(header) && !privateKey.includes("\n", privateKey.indexOf(header) + header.length)) {
        privateKey = privateKey.replace(header, header + "\n");
    }
    if (privateKey.includes(footer) && privateKey.lastIndexOf("\n") < privateKey.indexOf(footer)) {
        privateKey = privateKey.replace(footer, "\n" + footer);
    }

    privateKey = privateKey.trim() + '\n';
  }

  if (spreadsheetId && clientEmail && privateKey) {
    if (privateKey.length < 500) {
      googleSheetsStatus = "Error: Private Key seems too short.";
    } else {
      try {
        const auth = new google.auth.JWT({
          email: clientEmail,
          key: privateKey,
          scopes: ["https://www.googleapis.com/auth/spreadsheets"],
        });

        const sheets = google.sheets({ version: "v4", auth });
        const targetRange = process.env.GOOGLE_SHEET_RANGE || "A:E";
        
        await sheets.spreadsheets.values.append({
          spreadsheetId,
          range: targetRange,
          valueInputOption: "USER_ENTERED",
          requestBody: {
            values: [[timestamp, firstName, lastName, email, phone]],
          },
        });
        
        console.log("Successfully appended to Google Sheet");
        googleSheetsStatus = "Success";
      } catch (error: any) {
        console.error("Error appending to Google Sheet:", error);
        googleSheetsStatus = `Error: ${error.message}`;
      }
    }
  } else {
    googleSheetsStatus = "Missing credentials";
  }

  res.json({ 
    success: true, 
    message: "RSVP received successfully",
    debug: { googleSheets: googleSheetsStatus }
  });
});

// Vite middleware for development
if (process.env.NODE_ENV !== "production") {
  const { createServer: createViteServer } = await import("vite");
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
} else {
  // In production, we assume Vercel handles static files via vercel.json
  // But we keep this as a fallback
  const distPath = path.join(process.cwd(), "dist");
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Not Found");
      }
    });
  }
}

export default app;

if (process.env.NODE_ENV !== "production") {
  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
