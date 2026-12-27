<img src="docs/banner.svg" alt="AI Legal Assistant" width="100%">

A website for an advocate at the Patna High Court, with a chatbot that answers general questions about Indian law in English or Hindi.

**[Visit the live site](https://drbidhuranjan.netlify.app/)** · **[How it works](#how-it-works)** · **[Deploy](#deploy-on-netlify)**

![Home page of the advocate's website](docs/home.png)

## Features

| | |
|---|---|
| **AI legal assistant** | Explains general legal topics and court procedures, and refers specific cases to the chamber |
| **English and Hindi** | Instructed to reply in Hindi when the visitor writes in Hindi |
| **Enquiry form** | Sends enquiries through Netlify Forms and shows an error if one fails |
| **Responsive design** | Built for phones and desktops |

## How it works

```mermaid
flowchart LR
    V[Visitor] --> P[Web page]
    P -->|question| C[Node.js function]
    C -->|API key kept here| O[OpenRouter]
    P -->|enquiry| N[Netlify Forms]
    N --> E[Chamber]
```

- **The API key stays on the server** and is never sent to the browser.
- **Requests are checked** for size and format before they reach the AI model.
- **Messages are escaped** before they are shown, so visitors can't inject code into the page.

## Tech stack

HTML, CSS and JavaScript · Node.js serverless function · Netlify · OpenRouter

## Deploy on Netlify

1. Connect this repository to a Netlify site. Drag-and-drop deploys don't include the chat function.
2. Add `OPENROUTER_API_KEY` to the site's environment variables, using a key with a low credit limit.
3. Turn on form detection and add an email notification for new enquiries.
4. Redeploy, then test the form and the chat.

> The assistant gives general information, not legal advice.
