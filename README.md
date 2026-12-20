# Zoha Qamar: Personal Portfolio Website

An interactive personal portfolio built as a **pixel-art desktop experience** with an integrated AI chatbot.

Designed to showcase my projects, skills, and experience through a unique interactive interface.

## 🚀 Live Demo
👉 [Visit my portfolio](https://zohaq11.github.io/portfolio) 

## ✨ Features

- 🖥️**Interactive Desk UI:** Clickable objects linking to GitHub, LinkedIn, Resume, and portfolio sections.
- 🎨**Pixel Art Design:** Custom-designed pixel art assets and interactive elements.
- 📱**Responsive Layout:** Adapts to different screen sizes and devices.
- 🔗**React Router:** Client-side navigation for About and Contact pages.
- 🤖**AI Chatbot:** Ask questions about my experience, skills, and projects.
- ⛏️**Interactive Inventory** Minecraft-inspired inventory interface showcasing skills and tools from past work experience.
- ⚡**Full-Stack Deployment:** Frontend hosted on **GitHub Pages** with a serverless backend deployed through **Vercel**.

## 🧠 [AI Chatbot Integration](https://github.com/zohaq11/portfolio-api)

- Powered by a custom Node.js + OpenAI backend
- Uses Retrieval-Augmented Generation (RAG)
- Retrieves structured resume + personal facts
- Maintains short-term conversation context
- Strictly scoped to answering questions about Zoha

## 🛠️ Tech Stack

- **Frontend:** React, Tailwind CSS
- **Routing:** React Router DOM
- **Backend (Chatbot):** Node.js serverless functions + OpenAI API (via Vercel)
- **Deployment:** GitHub Pages (frontend) + Vercel (backend)

## 🔄 Version Control & Deployment

- **Semantic Versioning:** Maintains version history using Git tags and npm package versions.
- **Automated Releases:** Supports patch, minor, and major version increments through npm scripts.
- **Deployment:** Builds and deploys the frontend to GitHub Pages through an npm deployment workflow.
- **Version History:** Tracks development milestones and releases through Git.

## 🧩 Architecture

Frontend (React UI)
→ Sends chat request
→ Backend API (Vercel)
→ RAG + OpenAI
→ Response returned to UI