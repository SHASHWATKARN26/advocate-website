# Advocate website with AI legal assistant

A website for a Patna High Court advocate, with an enquiry form and an AI assistant that answers general questions about Indian law in English or Hindi.

**Live site:** [drbidhuranjan.netlify.app](https://drbidhuranjan.netlify.app/)

## How it works

- **Frontend:** HTML, CSS and JavaScript in `index.html`
- **AI assistant:** the page calls `/api/chat`, a Node.js serverless function that checks the request and calls the OpenRouter API. The API key stays on the server.
- **Enquiry form:** handled by Netlify Forms

## Deploy on Netlify

1. Connect this repository to the Netlify site. Drag-and-drop deploys don't include the chat function.
2. Add `OPENROUTER_API_KEY` under the site's environment variables. Use a new key with a low credit limit.
3. Turn on form detection under Forms, and add an email notification so the chamber receives each enquiry.
4. Redeploy, then test the form and the chat.
