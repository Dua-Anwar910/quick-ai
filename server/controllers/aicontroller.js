import OpenAI from "openai";
import sql from "../configs/db.js";
import fs from "fs";
import FormData from "form-data";
import { createRequire } from "module";
import axios from "axios";


const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");


const AI = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});


export const generateArticle = async (req, res) => {
  try {
    const userId = "test-user"; 
    const { prompt, length } = req.body;

    if (!prompt) {
      return res.json({ success: false, message: "Prompt is required" });
    }

    const response = await AI.chat.completions.create({
    model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: length || 500,
    });

    const content = response.choices[0].message.content;

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${prompt}, ${content}, 'article')
    `;

    res.json({ success: true, content });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};


export const generateBlogTitle = async (req, res) => {
  try {
    const userId = "test-user";
    const { prompt } = req.body;

    const response = await AI.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 100,
    });

    const content = response.choices[0].message.content;

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${prompt}, ${content}, 'blog-title')
    `;

    res.json({ success: true, content });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};


export const resumeReview = async (req, res) => {
  try {
    const userId = "test-user";
    const resume = req.file;

    if (!resume) {
      return res.json({ success: false, message: "No file uploaded" });
    }

    if (resume.size > 5 * 1024 * 1024) {
      return res.json({
        success: false,
        message: "Resume file size exceeds 5MB",
      });
    }

    const databuffer = fs.readFileSync(resume.path);

    const pdfData = await pdfParse(databuffer);
    const prompt = `Review the following resume and give clear feedback:\n\n${pdfData.text}`;

    const response = await AI.chat.completions.create({
     model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 400,
    });

    const content = response.choices[0].message.content;

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, 'Resume Review', ${content}, 'resume-review')
    `;

    res.json({ success: true, content });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
  export const removeBackground = async (req, res) => {
  try {
    const userId = "test-user";
    const image = req.file;

    if (!image) {
      return res.json({ success: false, message: "No image uploaded" });
    }

    const formData = new FormData();
    formData.append("image_file", fs.createReadStream(image.path));
    formData.append("size", "auto");

    const response = await axios.post(
      "https://api.remove.bg/v1.0/removebg",
      formData,
      {
        headers: {
          ...formData.getHeaders(),
          "X-Api-Key": process.env.REMOVEBG_API_KEY,
        },
        responseType: "arraybuffer",
      }
    );
const base64Image = Buffer.from(response.data).toString("base64")

 res.json({
      success: true,
      image: `data:image/png;base64,${base64Image}`,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
export const getCreations = async (req, res) => {
  try {
    const userId = "test-user"; // same as you used before

    const creations = await sql`
      SELECT id, prompt, content, type, created_at
      FROM creations
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `;

    res.json({ success: true, creations });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};


