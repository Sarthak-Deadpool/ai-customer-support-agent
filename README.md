<!-- @format -->

# AI Customer Support Agent

An AI-powered Customer Support Agent built with **Next.js**, **TypeScript**, and **Groq Llama 3.3** that processes e-commerce refund requests using deterministic business rules and LLM-powered natural language understanding.

The application simulates a real-world customer support workflow by combining AI-driven intent detection with backend tool orchestration and an explainable refund validation engine.

---

## Features

- AI-powered customer support assistant
- Intent classification (Greeting, Help, Policy, Refund, Unknown)
- Mock CRM with 15 customer profiles
- Mock order database
- Refund policy document
- Deterministic refund validation engine
- Modular tool orchestration
- Natural language chat interface
- Admin dashboard with reasoning logs
- Explainable approval/denial decisions
- Responsive UI built with Next.js App Router

---

## Demo

**Loom**

>https://www.loom.com/share/59e42452bb004bca9a2528972ee7fcb8
---

## Architecture

```text
                 User
                   │
                   ▼
         Intent Classifier (LLM)
                   │
    ┌──────────────┼──────────────┐
    │              │              │
 Greeting      Help/Unknown    Policy
    │              │              │
    ▼              ▼              ▼
 Conversation   Conversation   LLM + Policy
                   │
                   ▼
            Refund Request
                   │
                   ▼
             getOrder()
                   │
                   ▼
            getCustomer()
                   │
                   ▼
         getRefundPolicy()
                   │
                   ▼
          validateRefund()
                   │
                   ▼
        AI Response Generation
                   │
                   ▼
      Customer Chat + Admin Dashboard
```

---

## Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

### AI

- Groq API
- Llama 3.3 70B Versatile

### Backend

- Next.js API Routes

### Architecture

- AI Intent Classification
- Tool Orchestration
- Deterministic Business Logic

---

## Project Structure

```text
app/
├── api/
│   └── chat/

agents/
├── refundAgent.ts
├── intentClassifier.ts
├── conversationAgent.ts

components/
├── chat/
├── dashboard/

tools/
├── getCustomer.ts
├── getOrder.ts
├── getRefundPolicy.ts
├── validateRefund.ts

data/
├── customers.json
├── orders.json
├── refund-policy.md

types/
lib/
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/Sarthak-Deadpool/ai-customer-support-agent
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
GROQ_API_KEY=your_api_key
```

Run the development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

## Environment Variables

Create a `.env` file

```env
GROQ_API_KEY=your_api_key
```

---

## How It Works

1. User submits a message.
2. The Intent Classifier determines the user's intent.
3. Greeting, Help, and Unknown requests are handled conversationally.
4. Policy questions are answered using the refund policy document.
5. Refund requests invoke backend tools:
   - Retrieve order
   - Retrieve customer
   - Load refund policy
   - Validate refund eligibility
6. The LLM generates a professional customer-facing response.
7. The admin dashboard displays reasoning logs and validation results.

---

## Test Scenarios

### Greeting

```
Hi
```

### Help

```
What can you do?
```

### Policy Question

```
Can I refund a gift card?
```

### Approved Refund

```
Refund ORD1001
```

### Denied Refund

```
Refund ORD1005
```

### Invalid Order

```
Refund ORD9999
```

### Missing Order ID

```
I want a refund
```

---

## Future Improvements

- Voice support using OpenAI Realtime API or LiveKit
- Authentication
- Real database integration
- Chat history persistence
- Multi-agent workflow using LangGraph
- Admin analytics dashboard
- Human handoff support

---

## Author

**Sarthak Arya**

GitHub: https://github.com/Sarthak-Deadpool

---

## FFLicense

This project was created as part of a technical assessment for the **Next.js Developer** hiring process at **Jobform Automator**.
