// Long-form case-study content for the static project pages
// (rendered by scripts/seo-pages.mjs). Facts come from the owner. No invented
// metrics, clients or numbers. Engineering notes describe how each system works.
//
// Fields: answer, positioning, type, stack [label, icon], overview [p],
// challenge [p], features [icon, title, text], flow [title, text],
// decisions [title, text], role [bullet], faqs [q, a]

export const caseStudies = {
  saino: {
    answer: 'Saino is an AI receptionist built by Muhammad Waqas at Techclomate. One agentic system answers both phone calls and website chat: it books, cancels and reschedules appointments, answers questions about the business and passes messages to the owner.',
    positioning: 'A receptionist that picks up every call and every chat, with one brain behind both.',
    type: 'Voice and chat agent',
    stack: [['Python', 'fa-brands fa-python'], ['FastAPI', 'fa-solid fa-bolt'], ['LiveKit', 'fa-solid fa-tower-broadcast'], ['Streaming STT', 'fa-solid fa-microphone'], ['LLM agents', 'fa-solid fa-brain'], ['Streaming TTS', 'fa-solid fa-volume-high'], ['Tool calling', 'fa-solid fa-screwdriver-wrench']],
    overview: [
      'Saino handles the front desk for a service business. Customers can call or open the chat on the website. Either way they reach the same agent, with the same knowledge of the business and the same access to the calendar.',
      'It books new appointments, cancels and reschedules existing ones, answers questions about the services, and takes a message for the owner when something needs a person.',
    ],
    challenge: [
      'Phone calls are unforgiving. People talk over the agent, change their mind halfway through a sentence and expect an answer without a pause. A reply that comes a second late already feels broken.',
      'Callers also arrive in very different states. Someone moving an appointment because of an emergency needs a different tone from someone asking about prices. The system had to notice that and adjust, while still getting the booking right.',
      'Running voice and chat as two separate bots would mean two sets of prompts, two sets of bugs and answers that drift apart over time.',
    ],
    features: [
      ['fa-calendar-check', 'Booking, cancel and reschedule', 'The agent checks real availability and writes to the calendar during the conversation. It reads the slot back before it commits.'],
      ['fa-comments', 'One brain, two channels', 'Voice and chat share the same agent, tools and business knowledge. Only the input and output layer differs.'],
      ['fa-face-smile', 'Reads the situation', 'The agent picks up on the caller’s mood and urgency and changes its pace and wording to match.'],
      ['fa-envelope-open-text', 'Messages to the owner', 'Requests it should not handle alone are summarised and sent to the owner with the caller’s details.'],
      ['fa-circle-question', 'Answers about the business', 'Services, hours, location and policies come from the business’s own information, not from the model’s guesses.'],
      ['fa-hand', 'Handles interruptions', 'If the caller starts talking, the agent stops speaking and listens, the way a person would.'],
    ],
    flow: [
      ['Caller connects', 'A phone call or a chat session opens. Voice audio streams in through LiveKit.'],
      ['Speech to text', 'Streaming STT turns speech into text as the caller talks, so the agent can start thinking before they finish.'],
      ['Agent decides', 'The orchestrating agent reads intent and tone, then routes to booking, FAQ or message-taking.'],
      ['Tools act', 'Calendar and messaging tools run through FastAPI services. Every tool call is checked before it executes.'],
      ['Reply streams back', 'The answer is spoken with streaming TTS, or sent as text in chat.'],
    ],
    decisions: [
      ['Streaming at every step', 'STT, the LLM and TTS all stream. Audio starts playing from the first words of the reply instead of waiting for the full answer.'],
      ['Barge-in', 'Voice activity detection cuts playback as soon as the caller speaks, and the agent keeps the context of what it had already said.'],
      ['Confirm before writing', 'Changes to the calendar are read back to the caller first. A wrong booking costs more than one extra sentence.'],
    ],
    role: ['Designed the multi-agent architecture shared by voice and chat', 'Built the real-time voice pipeline and interruption handling', 'Wrote the booking, cancellation and messaging tools', 'Shaped how the agent adapts tone to the caller'],
    faqs: [
      ['What does the Saino AI receptionist do?', 'It answers calls and chats, books, cancels and reschedules appointments, answers questions about the business, and sends a message to the owner when a person is needed.'],
      ['Does Saino work for both voice and chat?', 'Yes. Voice and chat use one agentic system, so customers get the same answers and the same actions on either channel.'],
      ['How does Saino handle callers who interrupt?', 'The voice pipeline streams in both directions and stops speaking as soon as the caller talks, then continues from the new input.'],
    ],
  },
  copilot: {
    answer: 'Copilot is a voice assistant built by Muhammad Waqas at Techclomate for a garage management system. Staff run the CRM by speaking: the agent turns what they say into CRM actions and confirms them out loud.',
    positioning: 'A garage CRM you run by talking to it.',
    type: 'Voice-controlled CRM',
    stack: [['Python', 'fa-brands fa-python'], ['FastAPI', 'fa-solid fa-bolt'], ['Speech recognition', 'fa-solid fa-microphone'], ['LLM agent', 'fa-solid fa-brain'], ['Tool calling', 'fa-solid fa-screwdriver-wrench'], ['Text to speech', 'fa-solid fa-volume-high']],
    overview: [
      'Copilot sits on top of a garage management system. Instead of clicking through forms, staff say what they need and the CRM updates.',
      'Everything the team does in the CRM day to day can be done by voice. The agent maps a spoken request to the right CRM operation, fills in the fields and reports back.',
    ],
    challenge: [
      'In a workshop, hands are busy or dirty and the screen is across the room. Typing into a CRM gets put off, and records end up late or incomplete.',
      'Voice commands are loose. People say “the blue Corolla from this morning”, not a record ID. The agent has to resolve that to the right record before it changes anything, because a wrong update in a CRM is worse than no update.',
    ],
    features: [
      ['fa-microphone-lines', 'Full CRM by voice', 'Each CRM workflow is available as a spoken command, not only a few shortcuts.'],
      ['fa-list-check', 'Validated actions', 'Every operation is a typed tool. Arguments are checked against the CRM before the call goes through.'],
      ['fa-magnifying-glass', 'Finds the right record', 'The agent matches loose descriptions to the right customer, vehicle or job, and asks when it is not sure.'],
      ['fa-volume-high', 'Spoken confirmation', 'Changes are read back so staff know what happened without looking at a screen.'],
    ],
    flow: [
      ['Staff speak', 'A command is captured from the microphone and transcribed.'],
      ['Intent and entities', 'The agent works out what the person wants and which records they mean.'],
      ['Tool selection', 'It picks the CRM tool and builds the arguments.'],
      ['Validation', 'Arguments are checked. Missing or ambiguous details trigger a short follow-up question.'],
      ['CRM updated', 'The action runs through the CRM API and the result is spoken back.'],
    ],
    decisions: [
      ['Tools, not free text', 'The model never writes to the CRM directly. It can only call defined tools with typed arguments, which keeps every change predictable.'],
      ['Ask instead of guess', 'When two records match, the agent asks a short question. One extra sentence is cheaper than fixing the wrong job card.'],
    ],
    role: ['Designed the voice agent and its tool layer over the CRM', 'Built argument validation and the clarification flow', 'Built the speech input and spoken confirmation loop'],
    faqs: [
      ['What is the Copilot garage voice assistant?', 'A voice layer over a garage management CRM, so staff can do their CRM work by speaking.'],
      ['How does Copilot change CRM data safely?', 'Each action is a typed, validated tool. The agent asks when a request is unclear and confirms changes out loud.'],
    ],
  },
  neo: {
    answer: 'Neo is an agentic system built by Muhammad Waqas at Techclomate inside a photography CRM. It culls a shoot by picking the usable shots and dropping the rest, then edits the selected images.',
    positioning: 'Culling and editing a photo shoot, done by agents inside the studio’s CRM.',
    type: 'Agentic CRM feature',
    stack: [['Python', 'fa-brands fa-python'], ['FastAPI', 'fa-solid fa-bolt'], ['Computer vision', 'fa-solid fa-eye'], ['Image embeddings', 'fa-solid fa-vector-square'], ['Multi-agent', 'fa-solid fa-diagram-project'], ['Editing pipeline', 'fa-solid fa-wand-magic-sparkles']],
    overview: [
      'Neo is part of a CRM that photographers use to run their business. After a shoot, they upload the images and the agentic system takes over the two slowest jobs: culling and editing.',
      'Culling means going through every frame and deciding what to keep. Editing means applying a consistent look to what is kept. Neo does both and hands the photographer a gallery to review.',
    ],
    challenge: [
      'A single shoot can produce a very large number of frames, many of them near-identical bursts. Choosing between them by hand is slow, repetitive work.',
      'The decisions are partly technical (is it sharp, are the eyes open) and partly judgement (which of five similar frames is best). The system needed to handle both and stay consistent across a whole gallery.',
    ],
    features: [
      ['fa-filter', 'Technical rejects', 'Blurred frames, closed eyes and badly exposed shots are flagged automatically.'],
      ['fa-clone', 'Duplicate grouping', 'Near-identical shots are grouped, and the strongest frame of each group is kept.'],
      ['fa-wand-magic-sparkles', 'Consistent edits', 'The selected images get the same treatment, so the gallery looks like one set.'],
      ['fa-table-columns', 'Inside the CRM', 'It runs where the photographer already manages clients and galleries. No export, no extra app.'],
    ],
    flow: [
      ['Upload', 'The photographer uploads the shoot to the CRM.'],
      ['Score', 'Vision checks score each frame for sharpness, eyes and exposure.'],
      ['Group', 'Image embeddings cluster near-duplicates into moments.'],
      ['Select', 'A culling agent keeps the best frame per moment and drops technical rejects.'],
      ['Edit', 'An editing agent applies a consistent look to the selection, ready for review.'],
    ],
    decisions: [
      ['Separate agents for separate jobs', 'Culling and editing are different problems, so each has its own agent. The orchestrator passes the selection from one to the other.'],
      ['Photographer has the last word', 'Neo proposes a selection. The photographer can still bring back any frame before delivery.'],
    ],
    role: ['Designed the culling and editing agents and how they hand off', 'Built the image scoring and duplicate grouping', 'Integrated the pipeline into the CRM workflow'],
    faqs: [
      ['What is AI photo culling?', 'Selecting the usable photos from a shoot automatically, by rejecting blurred, closed-eye and duplicate frames and keeping the best of each moment.'],
      ['Does Neo also edit photos?', 'Yes. After culling, it applies consistent edits to the selected images so the gallery has one look.'],
    ],
  },
  clodio: {
    answer: 'Clodio is a social media automation system built by Muhammad Waqas at Techclomate. It uses the Model Context Protocol (MCP) to connect the app to Codex and Claude, generates posts, handles comments, and remembers corrections so the same mistake does not happen twice.',
    positioning: 'Social media that runs itself, and gets better each time someone corrects it.',
    type: 'MCP automation',
    stack: [['MCP', 'fa-solid fa-plug'], ['Claude', 'fa-solid fa-robot'], ['Codex', 'fa-solid fa-code'], ['Python', 'fa-brands fa-python'], ['FastAPI', 'fa-solid fa-bolt'], ['Agent memory', 'fa-solid fa-database']],
    overview: [
      'Clodio manages social media accounts for its customers. It writes posts, publishes them and replies to comments, so the customer only steps in when they want to.',
      'The app exposes its features as MCP tools. Codex and Claude connect to those tools and do the actual work: drafting content, reading comments, posting replies.',
    ],
    challenge: [
      'Keeping several accounts active takes daily effort. Most of it is repetitive, but it still has to sound like the brand.',
      'The harder problem is trust. Most AI tools make the same mistake again after you fix it. If a customer corrects the tone or a fact once, they should not have to correct it again next week.',
    ],
    features: [
      ['fa-pen-nib', 'Post generation', 'Drafts posts in the customer’s voice and prepares them for publishing.'],
      ['fa-reply-all', 'Comment handling', 'Reads incoming comments and replies in the brand’s tone.'],
      ['fa-plug', 'MCP tool layer', 'The app’s features are MCP tools, so Codex and Claude can use them through one standard interface.'],
      ['fa-brain', 'Learns from corrections', 'Each correction is saved as memory and applied the next time, so a fixed mistake stays fixed.'],
    ],
    flow: [
      ['Task arrives', 'A scheduled post is due or a new comment comes in.'],
      ['Load memory', 'The agent pulls the customer’s brand notes and past corrections.'],
      ['Call tools over MCP', 'Codex or Claude uses the app’s MCP tools to draft, read and publish.'],
      ['Publish', 'The post or reply goes out on the customer’s account.'],
      ['Learn', 'If the customer edits or rejects the output, the change is stored as a new rule.'],
    ],
    decisions: [
      ['MCP as the contract', 'Putting the app behind MCP means models can be swapped or combined without rewriting the integration.'],
      ['Corrections as memory', 'Corrections are stored per customer and loaded into every run. That is what makes it improve over time without retraining.'],
    ],
    role: ['Built the MCP server that exposes the app to Codex and Claude', 'Designed the post and comment agents', 'Built the correction memory loop'],
    faqs: [
      ['What is Clodio?', 'An MCP-based system that generates posts and handles comments for customers’ social media accounts using Codex and Claude.'],
      ['How does Clodio improve over time?', 'Every correction is saved as memory and applied to later outputs, so the same mistake does not come back.'],
      ['Why use MCP for this?', 'MCP gives the models one standard way to use the app’s features, so the same tools work with Codex and Claude.'],
    ],
  },
  numo: {
    answer: 'Numo is a diet, fitness and health AI built by Muhammad Waqas at Techclomate. It gives personalised diet guidance, includes fitness and health calculators, grounds its answers in verified sources with RAG, and supports pregnancy and breastfeeding.',
    positioning: 'Diet and health guidance that is personal, and grounded in sources you can check.',
    type: 'Health AI platform',
    stack: [['Python', 'fa-brands fa-python'], ['FastAPI', 'fa-solid fa-bolt'], ['RAG', 'fa-solid fa-book-open'], ['Vector search', 'fa-solid fa-magnifying-glass'], ['LLM agents', 'fa-solid fa-brain'], ['Calculators', 'fa-solid fa-calculator']],
    overview: [
      'Numo helps people with diet, fitness and general health. It builds guidance around the user’s own goals and preferences, and gives them calculators for the numbers they care about.',
      'It also covers pregnancy and breastfeeding, where general diet advice is often wrong or unsafe.',
    ],
    challenge: [
      'Health is a bad place for a chatbot to make things up. An answer that sounds confident but has no basis can hurt someone.',
      'At the same time, generic advice is not useful. The system had to be personal and careful at once.',
    ],
    features: [
      ['fa-utensils', 'Personal diet guidance', 'Advice shaped by the user’s goals, preferences and routine.'],
      ['fa-calculator', 'Fitness and health calculators', 'Deterministic calculators for common health numbers, so they never depend on the model’s arithmetic.'],
      ['fa-book-medical', 'Grounded answers', 'Answers are built from verified sources retrieved at question time.'],
      ['fa-person-pregnant', 'Pregnancy and breastfeeding', 'Dedicated guidance for a stage of life with its own rules.'],
    ],
    flow: [
      ['User asks', 'A question or a request for a plan comes in with the user’s profile.'],
      ['Retrieve', 'Relevant passages are pulled from the verified health content.'],
      ['Compute', 'Any numbers come from the calculators, not from the model.'],
      ['Answer', 'The agent writes a personal answer using only what was retrieved and computed.'],
    ],
    decisions: [
      ['Retrieval first', 'The model answers from retrieved sources, not from memory. If the sources do not cover it, the answer should say so.'],
      ['Code for numbers', 'Calculations run as code. Language models are not reliable calculators.'],
    ],
    role: ['Built the RAG pipeline over the verified content', 'Designed the personalisation and calculators', 'Built the FastAPI services behind the app'],
    faqs: [
      ['What is Numo?', 'A diet, fitness and health AI with personalised guidance, health calculators and answers grounded in verified sources.'],
      ['Why does Numo use RAG?', 'To base health answers on verified sources retrieved for each question, rather than on what the model remembers.'],
    ],
  },
  scai: {
    answer: 'SCAI is an agentic RAG system built by Muhammad Waqas at Techclomate. Users upload their PDFs and ask questions, and the system answers with citations that point back to the source.',
    positioning: 'Ask your PDFs a question. Get an answer you can check.',
    type: 'Agentic RAG',
    stack: [['Python', 'fa-brands fa-python'], ['FastAPI', 'fa-solid fa-bolt'], ['LangChain / LangGraph', 'fa-solid fa-link'], ['Embeddings', 'fa-solid fa-vector-square'], ['Vector search', 'fa-solid fa-magnifying-glass'], ['Reranking', 'fa-solid fa-arrow-down-wide-short']],
    overview: [
      'SCAI lets people talk to their own documents. They upload PDFs, ask questions in plain language and get answers drawn from those files.',
      'Each answer carries citations, so the user can open the exact passage it came from.',
    ],
    challenge: [
      'Long documents are slow to search by hand, and a single lookup often misses the answer when it is spread across sections.',
      'Plain chatbots fill gaps with invented text. For contracts, policies or reports, an answer without a source is not worth much.',
    ],
    features: [
      ['fa-file-pdf', 'Your own PDFs', 'Users upload documents and the system indexes them for search.'],
      ['fa-route', 'Planned retrieval', 'The agent decides what to search for, can search more than once, and reads before it answers.'],
      ['fa-quote-right', 'Citations', 'Every answer links back to the passages it used.'],
      ['fa-shield-halved', 'Stays in the documents', 'If the files do not contain the answer, it says so instead of guessing.'],
    ],
    flow: [
      ['Ingest', 'PDFs are parsed and split into chunks along their structure.'],
      ['Embed and index', 'Chunks are embedded and stored in a vector index.'],
      ['Plan', 'The agent breaks the question into the searches it needs.'],
      ['Retrieve and rerank', 'Candidate passages are found and reordered by relevance.'],
      ['Answer with citations', 'The answer is written from those passages, with references to each.'],
    ],
    decisions: [
      ['Agentic, not single-shot', 'A fixed one-search pipeline breaks on multi-part questions. Letting the agent plan and repeat retrieval handles them.'],
      ['Citations as a constraint', 'Requiring a source for each claim is the main control against hallucination.'],
    ],
    role: ['Built the ingestion and chunking pipeline', 'Designed the retrieval agent and reranking step', 'Built the cited answer generation and API'],
    faqs: [
      ['What is SCAI?', 'A chat-with-your-PDFs system built on agentic retrieval-augmented generation, with citations in every answer.'],
      ['What is agentic RAG?', 'RAG where an agent plans its retrieval steps, searching, reranking and reading as needed, instead of running one fixed lookup.'],
    ],
  },
  haskh: {
    answer: 'Haskh is an intelligent OCR system built by Muhammad Waqas at Techclomate. It converts scanned PDFs and images, including complex Urdu Nastaliq, into editable digital documents and keeps the original structure.',
    positioning: 'Scanned Urdu, including Nastaliq, turned into documents you can edit.',
    type: 'Document AI / OCR',
    stack: [['Python', 'fa-brands fa-python'], ['FastAPI', 'fa-solid fa-bolt'], ['OCR models', 'fa-solid fa-font'], ['Layout analysis', 'fa-solid fa-table-cells-large'], ['Image preprocessing', 'fa-solid fa-sliders'], ['DOCX export', 'fa-solid fa-file-word']],
    overview: [
      'Haskh takes scanned PDFs and images and turns them into editable documents. It works with Urdu written in Nastaliq, which most OCR tools handle poorly.',
      'The output keeps the structure of the original, so a scanned page comes back as a usable document instead of a block of text.',
    ],
    challenge: [
      'Nastaliq is a flowing, sloped script. Letters join into ligatures and words sit on a diagonal, so methods built for Latin text or even Naskh Arabic break down.',
      'Urdu also runs right to left. Rebuilding a page means getting reading order, line order and columns right, not only the characters.',
    ],
    features: [
      ['fa-language', 'Nastaliq recognition', 'Recognition built for connected, sloped Urdu script.'],
      ['fa-table-cells-large', 'Layout preserved', 'Headings, paragraphs and columns are detected and rebuilt in the output.'],
      ['fa-arrow-right-arrow-left', 'Right-to-left aware', 'Reading order and text direction are handled correctly in the final file.'],
      ['fa-file-pen', 'Editable output', 'Results come out as documents people can edit, not flat images.'],
    ],
    flow: [
      ['Input', 'A scanned PDF or image is uploaded.'],
      ['Clean up', 'The page is deskewed, denoised and binarised.'],
      ['Layout', 'Blocks, lines and reading order are detected.'],
      ['Recognise', 'Text is read line by line with Nastaliq-aware models.'],
      ['Rebuild', 'The document is reassembled with its structure into an editable file.'],
    ],
    decisions: [
      ['Line-level recognition', 'Reading whole lines suits Nastaliq better than splitting into characters, because the ligatures do not separate cleanly.'],
      ['Layout before text', 'Finding the structure first means the recognised text can be put back in the right place.'],
    ],
    role: ['Built the preprocessing and layout pipeline', 'Worked on Nastaliq text recognition', 'Built document reconstruction to editable formats'],
    faqs: [
      ['What is Haskh?', 'An OCR system that turns scanned PDFs and images, including Urdu Nastaliq, into editable documents while keeping their structure.'],
      ['Can Haskh read Urdu Nastaliq?', 'Yes. It is designed specifically for complex Urdu Nastaliq text.'],
    ],
  },
}

export const siteFaqs = [
  ['Who is Muhammad Waqas?', 'Muhammad Waqas (also known as Rai Vikii) is an Applied AI Engineer at Techclomate in Islamabad, Pakistan. Since March 2025 he has built production multi-agent AI automation systems, AI agents and voice agents.'],
  ['What does Muhammad Waqas build?', 'Multi-agent workflow automation, real-time voice receptionists, agentic RAG over documents, MCP tool integrations, fine-tuned open-source LLMs on CUDA, and AI services deployed on Google Cloud with attention to cost.'],
  ['Is Muhammad Waqas available for AI automation projects?', 'Yes. He takes on AI automation, AI agent, voice agent and RAG projects. Contact: raiwaqasabid@gmail.com.'],
  ['What technologies does Muhammad Waqas use?', 'Python, FastAPI, LangChain, LangGraph, LlamaIndex, MCP, OpenAI and Claude models, Hugging Face, PyTorch, CUDA, FAISS, LiveKit and Google Cloud Platform.'],
  ['Where is Muhammad Waqas based?', 'Islamabad, Pakistan. He works with clients remotely.'],
  ['What is his education?', 'MS in Artificial Intelligence from Air University, Islamabad.'],
]
