// Long-form blog articles rendered by scripts/seo-pages.mjs into dist/blog/.
// Written by Muhammad Waqas. No invented metrics, clients or results.
//
// Fields: slug, title, description (<=155 chars), date, readingTime, tags,
// related [project slugs], answer (first paragraph), sections [{ id, h, p: [..], list?: [..], img?: [slug, kind, alt] }],
// faqs [[q, a]]

export const articles = [
  {
    slug: 'ai-receptionist-one-agent-brain',
    title: 'How I built an AI receptionist that handles calls and chat with one agent brain',
    description: 'How I built Saino, an AI receptionist that books, cancels and reschedules over phone and chat using one shared agent, streaming voice and tool calls.',
    date: '2026-12-31',
    readingTime: '7 min read',
    tags: ['Voice agents', 'AI receptionist', 'LiveKit', 'Tool calling', 'Multi-agent'],
    related: ['saino', 'copilot'],
    answer: 'I built Saino, an AI receptionist, as one agent that owns the business logic, plus two thin channel layers on top: a real-time voice pipeline for phone calls and a text layer for website chat. The agent books, cancels and reschedules appointments through calendar tools, answers questions from the business’s own information, and sends a message to the owner when a person is needed. Voice and chat only differ in how text gets in and out.',
    sections: [
      {
        id: 'what', h: 'What does an AI receptionist actually need to do?',
        p: [
          'A front desk does a small number of things many times a day. It books appointments, moves them, cancels them, answers the same twenty questions about services and hours, and takes messages when something needs the owner.',
          'That list sounds simple. The difficulty is that each of those jobs has to work over a phone line, where people interrupt, change their mind mid-sentence and expect a reply without a pause. It also has to work in a chat box on the website, where people type half a question and leave the tab open for ten minutes.',
          'So the brief for Saino was clear. Handle those jobs correctly on both channels, and never write something wrong into the calendar.',
        ],
      },
      {
        id: 'one-brain', h: 'Why use one agent brain for voice and chat?',
        p: [
          'The first version of an idea like this is often two bots. One for the phone, one for chat. Each gets its own prompt and its own copy of the booking logic.',
          'That falls apart quickly. Fix a booking bug in one and the other still has it. Update the opening hours in one prompt and the other keeps giving the old answer. Over a few weeks the two drift apart and customers get different answers depending on how they contacted the business.',
          'In Saino there is one orchestrating agent. It holds the business knowledge, the tools and the rules about what it may do without asking. The voice layer turns audio into text and text back into audio. The chat layer passes text straight through. Both talk to the same agent with the same tools.',
          'This also made testing easier. I can test almost all of the behaviour through text, which is fast and repeatable, and keep voice testing for what is specific to voice: timing, interruptions and how replies sound when spoken.',
        ],
        img: ['saino', 'flow', 'Saino architecture: voice and chat channels feeding one orchestrating agent with calendar and messaging tools'],
      },
      {
        id: 'pipeline', h: 'How does the streaming voice pipeline work?',
        p: [
          'On a call, delay is the thing people notice first. If the line goes quiet after they stop talking, they assume something broke. The fix is to stream at every step instead of waiting for each stage to finish.',
        ],
        list: [
          'Audio comes in through LiveKit as a stream.',
          'Streaming speech-to-text produces partial transcripts while the caller is still speaking, so the agent has context before the sentence ends.',
          'When the caller finishes, the LLM starts generating, and its output is streamed token by token.',
          'Streaming text-to-speech starts speaking from the first words of the reply. The caller hears the start of the answer while the rest is still being written.',
        ],
      },
      {
        id: 'latency', h: 'How do you keep latency low on a phone call?',
        p: [
          'Streaming is most of it. The rest comes from small decisions that add up.',
          'Keep the first sentence of a reply short. A short opening gets to the speaker faster, and the longer detail can follow. I shape the prompt so the agent acknowledges first and explains second.',
          'Do slow work in parallel where it is safe. If the agent needs to check the calendar, it can say a short line like “let me check that” while the tool call runs, instead of staying silent.',
          'Keep the context lean. Every token in the prompt is time. The agent gets the business facts it needs and the recent turns of the conversation, not every document the business has.',
        ],
      },
      {
        id: 'barge-in', h: 'What happens when the caller interrupts?',
        p: [
          'People interrupt receptionists all the time, and they should be able to interrupt an AI one too. This is called barge-in.',
          'Voice activity detection listens while the agent is speaking. As soon as the caller starts talking, playback stops. The agent keeps a record of what it had already said, so it does not repeat itself or lose track. The new input then goes through the same path as any other turn.',
          'The detail that matters is knowing what was actually heard. If the agent planned three sentences and the caller cut in after one, only that first sentence is part of the conversation. Treating the whole planned reply as spoken leads to the agent referring to things the caller never heard.',
        ],
      },
      {
        id: 'tools', h: 'How does the agent book, cancel and reschedule safely?',
        p: [
          'Calendar actions are tool calls. The agent can check availability, create a booking, move a booking and cancel one. Each tool runs through a FastAPI service, and every call is validated before it executes: the slot must exist, the time must be inside business hours, the customer details must be present.',
          'The most useful rule I added is simple. Before any change to the calendar, the agent reads it back. “Thursday at 3 pm for a consultation, is that right?” Only after a clear yes does it write. One extra sentence costs a few seconds. A wrong booking costs a customer.',
          'Rescheduling gets the same treatment as a cancel plus a new booking, with both steps confirmed in one sentence so the caller does not feel interrogated.',
        ],
        img: ['saino', 'ui', 'Saino product interface showing a booking conversation'],
      },
      {
        id: 'tone', h: 'How does it adjust its tone to the caller?',
        p: [
          'Callers arrive in different states. Someone moving an appointment because of a family emergency should not get the same cheerful script as someone asking about prices.',
          'The agent reads the caller’s mood and urgency from what they say and how they say it, and adjusts its pace and wording. A stressed caller gets shorter sentences, fewer questions and a faster route to the outcome. A relaxed caller can get a bit more detail. The booking rules stay the same either way. Tone changes, correctness does not.',
        ],
      },
      {
        id: 'escalation', h: 'When does it hand off to a person?',
        p: [
          'An AI receptionist should know what it is not allowed to handle. Complaints, unusual requests, anything involving money beyond a standard booking, and anything the business has not given it information about all go to the owner.',
          'In those cases the agent says so plainly, collects the caller’s name, number and a short description, and sends a summary to the owner. It does not try to improvise an answer. A clear “I will pass this to the owner” is better than a confident wrong answer.',
        ],
      },
      {
        id: 'lessons', listFirst: true, h: 'What would I tell someone building one?',
        list: [
          'Put the business logic in one place. Channels should be thin.',
          'Stream everything on the voice path, and keep the first sentence short.',
          'Track what the caller actually heard, not what the agent planned to say.',
          'Validate every tool call, and confirm before writing.',
          'Write down what the agent must escalate, and test those cases as hard as the happy path.',
        ],
        p: [
          'If you want the product view of the same system, the Saino case study covers the features and stack. The Copilot case study shows the same voice approach applied to running a CRM by speech.',
        ],
      },
    ],
    faqs: [
      ['Can one AI agent really handle both phone calls and chat?', 'Yes. Keep the business logic, knowledge and tools in one agent, and make voice and chat thin layers that only convert input and output. Both channels then give the same answers.'],
      ['What is barge-in in a voice agent?', 'Barge-in means the caller can interrupt while the agent is speaking. Voice activity detection stops playback as soon as the caller talks, and the agent continues from the new input.'],
      ['How do you stop an AI receptionist from making wrong bookings?', 'Validate every calendar tool call and have the agent read the booking back to the caller before writing it. Anything outside its rules goes to the owner as a message.'],
    ],
  },
  {
    slug: 'agentic-rag-chat-with-pdfs-citations',
    title: 'Agentic RAG explained: how to build a chat-with-your-PDFs system that cites its sources',
    description: 'How I built SCAI, an agentic RAG system for PDFs: parsing, semantic chunking, hybrid search, reranking, an agent loop and page-level citations.',
    date: '2026-12-31',
    readingTime: '7 min read',
    tags: ['RAG', 'Agentic RAG', 'Citations', 'LangGraph', 'Vector search'],
    related: ['scai', 'numo'],
    answer: 'Agentic RAG is retrieval-augmented generation where an agent plans its own retrieval. Instead of running one search and answering from whatever comes back, the agent breaks the question into searches, reranks and reads the results, checks whether it has enough evidence, and searches again if it does not. In SCAI I used this loop for chat with your PDFs, and every claim in the answer cites the page it came from.',
    sections: [
      {
        id: 'why', h: 'Why is basic RAG not enough for PDFs?',
        p: [
          'Basic RAG is one step. Embed the question, find the closest chunks, paste them into the prompt, generate. It works for simple lookups where the answer sits in one paragraph.',
          'Real questions about documents are often not like that. “What changed between the two versions of this policy?” needs passages from two places. “What are the payment terms and who approves exceptions?” is two questions in one. A single search returns chunks that match part of the question and the model fills in the rest from its own head.',
          'For contracts, policies and reports, that filling-in is the problem. An answer without a source is not worth much, and an answer with a wrong source is worse.',
        ],
      },
      {
        id: 'ingest', h: 'How should you parse and chunk PDFs?',
        p: [
          'Retrieval quality is decided at ingestion. If the chunks are bad, no amount of clever prompting fixes it.',
          'Parsing comes first. PDFs mix headings, body text, tables, headers and footers. I extract text with its structure and keep the page number with every piece, because citations depend on it later. Repeated headers and footers get removed so they do not pollute search.',
          'Then chunking. Fixed-size chunks cut sentences and tables in half. I split along the document’s own structure, by headings and sections, and then by meaning within long sections, so each chunk is about one thing. Each chunk keeps metadata: document name, section heading and page range.',
        ],
        img: ['scai', 'flow', 'SCAI pipeline: PDF ingestion, chunking, embedding, agent retrieval loop and cited answer'],
      },
      {
        id: 'search', h: 'Why use hybrid search and reranking?',
        p: [
          'Embeddings are good at meaning. They find a passage about “ending the agreement” when the user asks about “termination”. They are weaker at exact terms: clause numbers, product codes, names.',
          'Keyword search is the opposite. So I run both and merge the results. This is hybrid search, and it catches the cases where either method alone misses.',
          'The merged list is still noisy. A reranker then scores each candidate against the actual question and reorders them. Only the top passages after reranking go to the model. This keeps the context small and relevant, which helps both answer quality and cost.',
        ],
      },
      {
        id: 'loop', h: 'What does the agent loop look like?',
        p: [
          'This is the part that makes it agentic. The loop I use has six steps:',
        ],
        list: [
          'Plan: read the question and decide what needs to be found. A two-part question becomes two searches.',
          'Search: run hybrid search for each planned query.',
          'Rerank: score and reorder the candidates against the question.',
          'Read: pass the top passages to the model and extract what is relevant.',
          'Verify: check whether the evidence actually answers every part of the question.',
          'Search again: if something is missing, write a new, more specific query and loop. Stop when the evidence is enough or a step limit is reached.',
        ],
      },
      {
        id: 'citations', h: 'How do page-level citations work?',
        p: [
          'Because every chunk carries its document name and page range, every passage the model reads has a source attached. The prompt requires each claim in the answer to reference the passage it came from.',
          'The interface turns those references into links. The user clicks a citation and lands on the page in the PDF. That is the whole point of the system. The user does not have to trust the model. They can check.',
        ],
        img: ['scai', 'ui', 'SCAI interface showing an answer with citations linking to PDF pages'],
      },
      {
        id: 'hallucination', h: 'How do you control hallucination?',
        p: [
          'Citations are the main control. If a sentence cannot point to a passage, it should not be in the answer.',
          'The second control is permission to say no. The agent is told clearly that if the documents do not contain the answer, it says so and does not guess. In the verify step, missing evidence leads to another search or to an honest “I could not find this in your documents”.',
          'The third is keeping the model on the passages. The answer is written from retrieved text only, not from general knowledge, and the context is kept small enough that the model reads all of it.',
        ],
      },
      {
        id: 'eval', h: 'How do you evaluate a RAG system?',
        p: [
          'I evaluate retrieval and answers separately, because they fail in different ways.',
          'For retrieval, build a set of real questions with the passage that answers each one. Then check whether the right passage shows up in the top results. When it does not, the fix is in chunking, search or reranking, not the prompt.',
          'For answers, check that each claim is supported by the cited passage, that every part of the question is covered, and that the system refuses when the answer is not in the documents. Include questions that have no answer on purpose. A system that never says “not found” is guessing somewhere.',
        ],
      },
    ],
    faqs: [
      ['What is the difference between RAG and agentic RAG?', 'RAG runs one fixed retrieval and answers. Agentic RAG lets an agent plan searches, rerank and read results, check whether the evidence is enough, and search again before answering.'],
      ['How do you get an AI to cite page numbers from a PDF?', 'Keep the page range as metadata on every chunk at ingestion. The model then cites the passages it used, and the interface links each citation to that page.'],
      ['How do you stop a chat-with-PDF system from making things up?', 'Require a citation for every claim, answer only from retrieved passages, and let the system say the answer is not in the documents instead of guessing.'],
    ],
  },
  {
    slug: 'mcp-social-media-ai-learns-from-mistakes',
    title: 'Using MCP to build a social media AI that learns from its mistakes',
    description: 'How I built Clodio: an MCP server connecting a social media app to Claude and Codex, with correction memory so a fixed mistake stays fixed.',
    date: '2026-12-31',
    readingTime: '6 min read',
    tags: ['MCP', 'Claude', 'Codex', 'Agent memory', 'Social media automation'],
    related: ['clodio'],
    answer: 'I built Clodio by putting the social media app behind an MCP server, so Claude and Codex can draft posts, schedule them, read comments and reply through one standard set of tools. The part that makes it useful is correction memory. When a customer fixes a post or a reply, the fix is stored as a rule for that customer and loaded into every later run, so the same mistake does not come back.',
    sections: [
      {
        id: 'problem', h: 'What problem was Clodio solving?',
        p: [
          'Keeping several social media accounts active is daily work. Most of it is repetitive: write a post, schedule it, answer comments. It still has to sound like the brand.',
          'AI can do the repetitive part. The harder problem is trust. Most AI tools repeat the same mistake after you fix it. You correct the tone on Monday and get the same tone on Wednesday. After a few rounds of that, people stop using the tool.',
          'So the goal was not only to automate posting. It was to make corrections stick.',
        ],
      },
      {
        id: 'mcp', h: 'What is MCP and why use it here?',
        p: [
          'The Model Context Protocol is a standard way to expose tools and data to AI models. You write an MCP server that describes what your app can do, and any model client that speaks MCP can use those tools.',
          'In Clodio, the app’s features are MCP tools: create a draft, schedule a post, list new comments, post a reply, read brand notes, read and write corrections. Claude and Codex connect to the same server.',
          'Each tool has a narrow job and a clear description. The model reads those descriptions to decide what to call, so vague tool names lead to wrong calls. “schedule_post” with a required time and account is easier for a model to use correctly than one general “do_social_action” tool with many optional fields.',
          'The benefit is that the integration is written once. I can change which model handles which job, or use both, without rewriting how they talk to the app. MCP is the contract between the models and the product.',
        ],
        img: ['clodio', 'flow', 'Clodio architecture: app exposed as an MCP server to Claude and Codex, with correction memory'],
      },
      {
        id: 'jobs', h: 'How does it generate, schedule and reply?',
        p: [
          'There are two main jobs, and each one starts the same way.',
        ],
        list: [
          'A task arrives: a scheduled post is due, or a new comment comes in.',
          'The agent loads the customer’s brand notes and their past corrections.',
          'It uses the MCP tools to do the work: draft the post or read the comment thread and write a reply.',
          'The output goes to review or out to the account, depending on the customer’s settings.',
          'If the customer edits or rejects it, the change is captured as a new correction.',
        ],
      },
      {
        id: 'memory', h: 'How does correction memory work?',
        p: [
          'When a customer changes an output, the system compares what the agent produced with what the customer wanted and turns the difference into a short, specific rule. “Do not use exclamation marks.” “Our product name is written in lowercase.” “Never mention pricing in comment replies.”',
          'These rules are stored per customer. Every time the agent runs for that customer, the rules are loaded with the brand notes before it writes anything. The model does not need retraining. It simply starts each run knowing what it got wrong before.',
          'Two details matter. Rules must be specific, because a vague rule like “be better” changes nothing. And rules belong to one customer, because a correction for one brand can be wrong for another.',
        ],
      },
      {
        id: 'review', h: 'Where does human review fit?',
        p: [
          'Review is where the corrections come from, so it is part of the design, not an afterthought.',
          'Customers can review posts and replies before they go out. Each edit or rejection teaches the system something. As corrections pile up, there is less to fix. The customer stays in control of what goes out under their name, and the review step is also the training signal.',
        ],
        img: ['clodio', 'ui', 'Clodio interface showing a drafted post with review and correction controls'],
      },
      {
        id: 'guardrails', h: 'What guardrails does a social media agent need?',
        p: [
          'An agent that posts in public under a brand name needs limits that do not depend on the model behaving well.',
        ],
        list: [
          'Tool scope: the MCP server only exposes what the agent needs. It can post and reply on the connected accounts, and nothing else.',
          'Rules before writing: brand notes and corrections are loaded on every run, not only when someone remembers.',
          'Sensitive topics: complaints and anything that looks like a dispute are flagged for a person instead of answered automatically.',
          'Review settings: customers decide what can go out directly and what waits for approval.',
        ],
      },
      {
        id: 'takeaways', h: 'What did I learn building it?',
        p: [
          'MCP made the model side simple. Once the app was a set of clear tools, connecting Claude and Codex was the easy part.',
          'The real work was memory. Capturing corrections as specific, per-customer rules and loading them every time is what turned a posting bot into something people keep using. The Clodio case study has the product view of the same system.',
        ],
      },
    ],
    faqs: [
      ['What is MCP in AI?', 'The Model Context Protocol is a standard way for AI models to use an app’s tools and data. You write an MCP server once, and any MCP client, such as Claude, can use it.'],
      ['How can an AI agent learn from mistakes without retraining?', 'Store each correction as a specific rule for that user and load the rules into every run. The model follows them from the start, so the fixed mistake does not repeat.'],
      ['Is it safe to let AI reply to social media comments?', 'With limits. Restrict the tools it can use, load brand rules every run, send complaints and disputes to a person, and let the owner choose what needs approval.'],
    ],
  },
]
