/* All site content lives here. Add a question to QA and it appears in both the FAQ
   list and the AI assistant. Nothing else needs editing. */

const SITE = {
  name: "Shodunke Samuel",
  email: "shodunkesamuel4@gmail.com",
  phone: "+234 708 311 4946",
  whatsapp: "2347083114946",
  calendar: "https://calendly.com/shodunkesamuel4/30min",   // booking link (Calendly)
  resume: "resume.pdf",
  photo: "images/samuel.jpg",
  /* Every assistant conversation is posted here and emailed to the address above.
     Leave empty to keep transcripts in the browser only. */
  transcript: "https://formsubmit.co/ajax/shodunkesamuel4@gmail.com"
};

/* ---------- tools slideshow ---------- */
const TOOLS_A = [["GoHighLevel","GHL","#38bdf8","images/icons/gohighlevel.png"],["Make.com","MK","#a855f7","images/icons/make.svg"],["Zapier","ZP","#ff4a00","images/icons/zapier.svg"],["n8n","n8n","#ea4b71","images/icons/n8n.svg"],["Stripe","ST","#635bff","images/icons/stripe.svg"],["Lovable","LV","#7c3aed","images/icons/lovable.png"],["Webhooks","WH","#c084fc","images/icons/lu-webhook.svg"]];
const TOOLS_B = [["Conversation AI","AI","#22c55e","images/icons/lu-message-square.svg"],["Voice AI","VX","#f59e0b","images/icons/lu-phone.svg"],["APIs","API","#3b82f6","images/icons/lu-plug.svg"],["Google Drive","GD","#1fa463","images/icons/googledrive.svg"],["OpenAI Whisper","OW","#10a37f","images/icons/openai.svg"],["JSON2Video","J2V","#ec4899","images/icons/lu-clapperboard.svg"],["Metricool","MC","#0ea5e9","images/icons/lu-chart-bar.svg"]];

/* ---------- what I fix ---------- */
const FIXES = [
  ["Automation","Leads go cold before anyone follows up","Automated follow-up that texts and emails new leads straight away and keeps going until they reply."],
  ["AI agents","Calls and chats go unanswered after hours","AI chat and voice agents that answer questions, qualify leads and book appointments around the clock."],
  ["Automation","Onboarding new clients is manual","Automated onboarding that collects details, sends the right messages and sets up the next steps."],
  ["CRM","Leads are scattered across forms and platforms","One CRM with pipelines, tags and forms that keeps every lead in one place."],
  ["Funnels","No page turns visitors into enquiries","Landing pages and websites with clear calls to action, forms and booking calendars."],
  ["Integrations","Your tools do not talk to each other","Integrations through Make, Zapier, n8n and webhooks, so data moves without copy and paste."]
];

/* ---------- projects ---------- */
const PROJECTS = [
  {cat:"funnels", slug:"munoz-construction-website", img:"images/munoz-construction-website.jpg", video:"videos/munoz-construction-website.mp4", poster:"images/munoz-construction-website-poster.jpg", t:"Munoz Construction — contractor website", tag:"Website",
   d:"Lead-focused website for a general contractor in Bayard, NM, with call and free-estimate buttons, services and reviews.",
   ov:"A website for Munoz Construction, a family-operated general contractor in Bayard, New Mexico, built with Lovable. Home, About, Services and Contact pages. The home page opens with a hero that leads with Call and Request Free Estimate buttons, followed by services, customer reviews and a closing call-to-action.",
   impl:["Designed the home hero with Call and Request Free Estimate calls-to-action","Built the About and Services pages — remodeling, additions and carpentry","Built a Contact page with a project request form, business hours and payment methods","Linked the business address to Google Maps for directions","Added a trust bar, a reviews section and a closing call-to-action"],
   out:"A four-page site where every page ends in a way to enquire."},
  {cat:"funnels", slug:"dermatology-clinic-landing-page", img:"images/dermatology-landing-page-cover.jpg", video:"videos/dermatology-landing-page.mp4", poster:"images/dermatology-landing-page.jpg", t:"Dermatology clinic — offer page & booking calendar", tag:"Landing page",
   d:"GoHighLevel landing page with a 10% offer popup form, services, FAQ and an embedded booking calendar.",
   ov:"A landing page for a dermatology clinic built in GoHighLevel. The hero leads with a \"Claim 10% Off Any Service\" call-to-action that opens a popup lead form collecting first name, last name, phone and email. Below it: the clinic's services, an FAQ, and a booking calendar for consultations.",
   impl:["Built the hero section with the 10% offer call-to-action","Set up a popup lead-capture form opened from the offer buttons","Laid out service sections: medical dermatology, cosmetic dermatology, skin rejuvenation and hair restoration","Added an FAQ answering common skin-care questions","Added a booking calendar for scheduling consultations"],
   out:"One page that captures the lead and books the consultation without leaving it."},
  {cat:"funnels", slug:"eye-care-clinic-website", img:"images/eyecare-website-cover.jpg", video:"videos/eyecare-website.mp4", poster:"images/eyecare-website.jpg", t:"Eye care clinic — multi-section website", tag:"Website",
   d:"Multi-section GoHighLevel website for an eye-care clinic with services, eyewear, gallery and a contact form.",
   ov:"A multi-section website for an eye-care clinic built in GoHighLevel. It opens with a \"See the World Clearly With Expert Care\" hero and a Get in Touch button, then moves through key figures, services (eye exams, vision testing and prescription glasses), premium eyewear, an optical gallery and an Instagram section.",
   impl:["Designed the hero section with calls-to-action","Built the services section for eye exams, vision testing and prescription glasses","Added a premium eyewear section and an optical photo gallery","Added an About Us section and an Instagram section","Added a contact form and site navigation"],
   out:"A full clinic site that works as marketing and as a booking funnel."},
  {cat:"funnels", slug:"roofing-company-website", img:"images/apex-roofing-website-cover.jpg", video:"videos/apex-roofing-website.mp4", poster:"images/apex-roofing-website.jpg", t:"Apex Roofing — roofing company website", tag:"Website",
   d:"Roofing company website built around a free-inspection offer, with services, process steps and a request form.",
   ov:"A website for Apex Roofing Solutions built around a free-inspection offer. The page opens with a \"Your Roof. Done Right.\" hero and a Free Inspection button, then shows trust figures, services (including emergency service, gutter systems and solar-ready roofing), a four-step process, the roofing materials used, and a request form.",
   impl:["Designed the hero with a Free Inspection call-to-action and the phone number in the navigation","Added a trust-figures bar and a services section","Laid out the four-step process: free inspection, estimate, installation, walkthrough","Added a materials section","Built a free-inspection request form with contact details and service hours"],
   out:"An offer-led site that turns a visit into an inspection request."},
  {cat:"automation", slug:"customer-followup-email-nurturing", img:"images/customer-followup-email-nurturing.jpg", video:"videos/customer-followup-email-nurturing.mp4", poster:"images/customer-followup-email-nurturing.jpg", t:"Automated customer follow-up & email nurturing", tag:"Workflow",
   d:"Email follow-up workflow with timed delays, reply-based branching and internal notifications.",
   ov:"An automated email follow-up workflow in GoHighLevel to manage contact communication and improve follow-up consistency. The workflow uses timed delays and conditional logic to evaluate contacts and decide the next action — different automation paths depending on whether the contact replied, with scheduled email follow-ups or an internal alert to the team.",
   impl:["Configured workflow triggers and timed delays","Built conditional branches to evaluate contact conditions","Set up automated email follow-up actions","Created separate workflow paths based on conditions","Configured additional waiting periods between follow-ups"],
   out:"A structured follow-up system that automates communication, reduces manual intervention and keeps engagement consistent."},
  {cat:"automation", slug:"conditional-followup-email-nurturing", img:"images/conditional-followup-email-nurturing.jpg", video:"videos/conditional-followup-email-nurturing.mp4", poster:"images/conditional-followup-email-nurturing.jpg", t:"Conditional follow-up & email nurturing", tag:"Workflow",
   d:"Conditional nurturing workflow using timed delays and branching logic to decide each contact's next step.",
   ov:"A conditional email nurturing workflow in GoHighLevel. After an initial 24-hour wait, contacts are evaluated against specific conditions and directed into different paths — an email, a further follow-up interval, or removal from the workflow when they meet the criteria.",
   impl:["Configured timed delays using GoHighLevel Wait actions","Built conditional branches to segment contacts","Set up automated email follow-up actions","Configured additional waiting periods between follow-ups","Implemented workflow removal actions to prevent unnecessary automation","Created separate paths for different contact conditions"],
   out:"Follow-up that adapts to each contact instead of sending everyone the same sequence."},
  {cat:"automation", slug:"automated-lead-capture-nurturing", img:"images/automated-lead-capture-nurturing.jpg", video:"videos/lead-nurture-workflow.mp4", poster:"images/automated-lead-capture-nurturing.jpg", t:"Automated lead capture & nurturing system", tag:"CRM",
   d:"Facebook Lead Ads and website forms feeding one GoHighLevel CRM, with tagging, pipelines and email/SMS follow-up.",
   ov:"An automated lead management and nurturing system in GoHighLevel, integrating Facebook Lead Ads and website contact forms with a centralised CRM. Incoming leads create or update contact records, are organised with tags and pipelines, and trigger email and SMS sequences that acknowledge the enquiry and nurture the prospect.",
   impl:["Facebook Lead Ads and website form integration","Automated lead capture and CRM contact management","Contact tagging and pipeline organisation","Automated email and SMS follow-up sequences","Lead nurturing and engagement workflows","Structured follow-up to reduce missed opportunities"],
   out:"Streamlined lead management, no manual data entry, faster response and a consistent follow-up process."},
  {cat:"ai", slug:"hvac-ai-lead-qualification", img:"images/hvac-ai-lead-qualification.jpg", video:"videos/hvac-ai-agent-demo.mp4", poster:"images/hvac-ai-agent-demo.jpg", sound:true, t:"HVAC AI lead qualification & appointment automation", tag:"AI agent",
   d:"Qualification covering service type, issue, urgency, emergency handling, booking and follow-up.",
   ov:"An HVAC lead-qualification system covering service type, issue, urgency, emergency handling, appointment booking, pipeline movement and follow-up automation.",
   impl:["Qualification logic for emergency cases and standard repairs","Custom fields for the details that matter","Appointment-status conditions","Automated customer and internal notifications"],
   out:"Safe to run unattended: configured never to quote or guess prices, and to respect opt-out and do-not-contact requirements."},
  {cat:"automation", slug:"coaching-onboarding-automation", img:"images/coaching-onboarding-automation.jpg", t:"Coaching onboarding automation", tag:"Workflow",
   d:"Onboarding automation that reduced manual onboarding workload by approximately 50%.",
   ov:"Onboarding automation for a coaching business, reducing manual onboarding workload by approximately 50%.",
   impl:["Structured the CRM stages","Built the follow-up workflows","Set up client communications","Automated task progression"],
   out:"Onboarding steps were handled manually; moving them into structured CRM stages took about half of that manual work off the team."},
  {cat:"ai", slug:"conversational-ai-lead-engagement", img:"images/conversational-ai-lead-engagement.jpg", t:"Conversational AI lead engagement", tag:"AI agent",
   d:"Conversational automation built to improve lead engagement, with a reported ~40% increase.",
   ov:"Conversational automation designed to improve lead engagement for a client workflow.",
   impl:["Implemented the conversational automation","Built the engagement flow the client workflow needed"],
   out:"The client workflow reported an increase of approximately 40% in lead engagement."},
  {cat:"ai", slug:"voice-ai-roofing", img:"images/voice-ai-roofing.jpg", t:"Voice AI agent — roofing", tag:"Voice AI",
   d:"Voice AI agent for roofing leads with 24/7 call coverage, scheduling and routing.",
   ov:"A voice AI agent for handling roofing leads around the clock.",
   impl:["Configured 24/7 call coverage","Appointment scheduling","Call routing","Roofing-specific qualification logic"],
   out:"Roofing leads need industry-specific qualification, so calls are routed and booked correctly rather than handled generically."},
  {cat:"automation", slug:"hvac-followup-billing", img:"images/hvac-followup-billing.jpg", t:"HVAC follow-up & client billing automations", tag:"Workflow",
   d:"Conditional follow-up for unbooked HVAC leads and a status-based client billing pipeline.",
   ov:"Follow-up for HVAC leads who didn't book, plus a billing pipeline for client accounts.",
   impl:["Conditional follow-up logic for unbooked leads","Timed email sequences","Pipeline and tag updates","A billing pipeline organised around Active/Paid, Payment Due Soon, Past Due and On Hold/Cancelled"],
   out:"Billing status visible at a glance, each state with a matching status tag."},
  {cat:"integrations", slug:"multi-platform-content-automation", img:"images/multi-platform-content-automation.jpg", t:"Multi-platform content automation", tag:"Integration",
   d:"Automation that turns source content into captioned social videos and schedules publishing.",
   ov:"An automation workflow that turns source content into captioned social videos and schedules them for publication.",
   impl:["Google Drive as the source","OpenAI Whisper transcription","JSON2Video for captioned video generation","Metricool for scheduled publishing","API-based processing between the steps"],
   out:"Several separate tools working as one pipeline, from Drive to scheduled post."}
];

/* ---------- who I work with ---------- */
const ICA = [
  ["Who","Owner-led service businesses, coaches and clinics that already get enquiries but lose some of them to slow or missed follow-up."],
  ["What frustrates them","Calls and messages go unanswered after hours. Leads sit in inboxes, forms and spreadsheets. Follow-up depends on someone remembering."],
  ["What they want","A system that replies fast, books appointments and shows where every lead stands."],
  ["How I help","A CRM with pipelines, automated follow-up, AI chat and voice agents and a booking calendar — set up, tested and documented."]
];
const NICHES = [
  ["Real estate","Lead capture, speed-to-lead follow-up and showing bookings"],
  ["Coaches & consultants","Booking, onboarding and payment follow-up"],
  ["Home services","Plumbing, roofing, HVAC, electrical, cleaning and landscaping"],
  ["Dentists & clinics","Appointment booking, reminders and recall"],
  ["Med spas & skin clinics","Consultation booking and offer follow-up"],
  ["Eye care","Exam booking and reminders"],
  ["Contractors & construction","Estimate requests and project follow-up"],
  ["Law & professional services","Intake forms and consultation booking"],
  ["Fitness & wellness","Trial sign-ups and membership follow-up"],
  ["Insurance & finance","Quote requests and nurture sequences"],
  ["Solar & energy","Lead qualification and site-visit booking"],
  ["Salons & barbershops","Online booking and no-show reminders"]
];

/* ---------- process / journey ---------- */
const STEPS = [
  ["01","Tell me the problem","Share what is slowing the business down and where leads or time are lost."],
  ["02","I map the workflow","I turn it into a clear workflow before building anything."],
  ["03","Built, tested, documented","I test every automation before it goes live and document it so you can maintain it."]
];
const JSTEPS = [
  ["Enquiry arrives","A call, form, chat or ad lead comes in"],
  ["Instant reply","A text or email goes out straight away"],
  ["AI qualifies","Answers questions and asks the key details"],
  ["Appointment booked","On the calendar, with a confirmation"],
  ["Reminders and follow-up","No-shows and quiet leads are chased"],
  ["Review and repeat","Happy customers are asked for a review"]
];

/* ---------- skills / experience ---------- */
const SKILLS = [
  ["CRM & platforms",["GoHighLevel (HighLevel)","CRM Architecture","Pipeline Setup","Memberships & Courses","Other CRM Platforms"]],
  ["Automation",["Workflow Automation","Marketing Automation","Lead Generation & Nurturing","Appointment & Follow-up Automation","Make.com","Zapier","n8n"]],
  ["AI",["AI Agent Development","Conversational AI","Voice AI","AI Automation Workflows"]],
  ["Sales",["Sales Funnels","Landing Pages","Email / SMS Automation"]],
  ["Integrations",["Webhooks","API Integrations","Stripe / Payment Workflows","Databases","Git / GitHub"]],
  ["Admin & support",["Virtual Assistance","Client Communication","Remote Collaboration"]]
];
const EXP = {
  role:"CRM & Automation Specialist", co:"Freelance", loc:"Remote", when:"2022 — Present",
  sum:"Building CRM systems, funnels, automations, AI agents and integrations for online businesses.",
  pts:[
    "Design and implement CRM systems, pipelines, forms, workflows, automations, lead-nurturing sequences and appointment processes for online businesses",
    "Build GoHighLevel funnels, landing pages, forms, pipelines, email/SMS workflows, payment flows, memberships and client onboarding systems",
    "Develop and configure conversational and voice AI agents for lead qualification, customer support, appointment scheduling, routing and follow-up",
    "Connect business applications through Make.com, Zapier, n8n, webhooks, APIs and databases to reduce manual work and keep customer data synchronised",
    "Work remotely with clients, translate business requirements into technical workflows, test automations, troubleshoot issues and document processes"
  ],
  tags:["GoHighLevel","AI Agents","Make.com","Zapier","n8n","Webhooks"]
};
const FACTS = [
  ["Experience","4 years, since 2022"],
  ["Location","Lagos, Nigeria (remote)"],
  ["Education","B.Sc. Computer Science, University of Ibadan (2023)"],
  ["Languages","English · site also in French & Spanish"],
  ["Status","Open to remote projects"]
];

/* ---------- reviews ---------- */
const REVIEWS = [
  {q:"Samuel delivered exactly what we needed for this project. He built a complete funnel and automation system that is well-structured and easy to manage. Everything was tested and working properly before handover, and he was responsive throughout the process. The system has improved how we capture and follow up with leads. Overall, a very smooth experience.", t:"GoHighLevel Funnel & Automation Expert Needed to Build Advanced CRM + Automation System", d:"April 2026", tags:["Committed to Quality","Clear Communicator","Accountable for Outcomes"]},
  {q:"Samuel has excellent troubleshooting skills. Fixed our GoHighLevel workflow problems fast and made sure everything was working properly before delivery.", t:"Fix GoHighLevel Workflow Issues", d:"May 2026", tags:["Committed to Quality","Solution Oriented","Clear Communicator"]},
  {q:"Excellent work from Samuel, he's very skilled and reliable. He handled the GHL AI setup smoothly and delivered exactly what I needed.", t:"GoHighLevel AI Agent Setup & Automation Specialist", d:"November 2025", tags:["Reliable","Committed to Quality","Solution Oriented"]},
  {q:"Clear roadmap to build go high level a2p, automations and review of lead sources. Reasonable pricing and quick turnaround.", t:"30 minute consultation", d:"August 2026", tags:["Clear Communicator","Detail Oriented"]},
  {q:"Samuel went above and beyond my project requirements and found the best way to do everything. We're ending the contract because the project is complete, but I'm really glad to…", t:"GHL Live Event Registration Flow", d:"July 2026", tags:["Committed to Quality","Detail Oriented","Accountable for Outcomes"]},
  {q:"I had a great experience working with Samuel. He delivered excellent results, was always available, and met all my expectations and deadlines. Communication was smooth throughout the project, and everything…", t:"GHL Funnel & Automation Expert", d:"February 2026", tags:["Reliable","Collaborative","Committed to Quality"]}
];

/* ---------- checklist ---------- */
const CHECKLIST = [
  ["01","Capture","Every enquiry ends up in the same place",[
    "Form, phone call, ad lead, DM and chat all create one contact record.",
    "The lead source is recorded, so you can see which channel brings work.",
    "New leads are tagged and placed in the pipeline automatically, with no manual entry."
  ]],
  ["02","Speed","A lead hears back before it goes cold",[
    "Every new enquiry gets a reply inside a minute, including after hours.",
    "Missed calls get an automatic text back with a booking link.",
    "Quotes and estimates have a follow-up that runs until the customer decides."
  ]],
  ["03","Follow-up","Nothing depends on someone remembering",[
    "Follow-up stops on its own when a contact replies or books.",
    "No-shows get reminders before the appointment and a rebooking path after.",
    "Every completed job ends with an automatic review request."
  ]],
  ["04","Visibility","You can see where every lead stands",[
    "Pipeline stages match how the business actually runs, not a generic template.",
    "You can answer \"where is this lead?\" without asking anyone.",
    "The workflows are written down, so the team can run them without you."
  ]]
];

/* ---------- Q&A: one list for the FAQ page and the AI assistant ----------
   k = how someone might ask it (assistant matching), q = the question shown
   on the page (leave empty to keep it assistant-only), a = the answer.      */
const QA = [
  {id:"who", faq:true, k:["who are you","what do you do","about you","introduce"],
   q:"Who are you and what do you do?",
   a:"I'm Samuel Shodunke, a CRM and Automation Specialist and AI Agent Developer. I build CRM systems, sales funnels, follow-up automations, AI chat and voice agents, websites and integrations that turn business processes into reliable, automated systems."},

  {id:"services", faq:true, k:["services","service","what do you build","what he builds","what do you actually build","offer","crm","funnel","funnels","pipeline","pipelines","workflow","workflows","automation","automations","systems"],
   q:"What do you actually build?",
   a:"CRM systems, sales funnels, marketing automations, AI agents and integrations — mostly in GoHighLevel. Day to day that means pipelines, forms, email/SMS sequences, booking and follow-up flows, and connecting the tools a business already uses."},

  {id:"pricing", faq:true, k:["price","pricing","cost","costs","how much","rate","budget","quote","charge","fees"],
   q:"How much does it cost?",
   a:"There's no fixed price list — every build is scoped, so cost depends on how much is being built. The quickest way to a real number is a free 30-minute call: pick a time on {{cal}}, or write to {{email}}. I won't guess a figure."},

  {id:"available", faq:true, k:["available","availability","free","start date","when can","open to work","capacity"],
   q:"Are you available right now?",
   a:"Yes — I'm open to remote projects at the moment. The soonest start date depends on what's already booked in, so the quickest way to know is to book a call on {{cal}} — that shows the next free times."},

  {id:"book", faq:true, k:["book","booking","book a call","call","calls","meeting","appointment","schedule","calendar","consultation"],
   q:"How do we start — can I book a call?",
   a:"Yes — pick any slot that suits you on {{cal}}. It's 30 minutes, free, and you'll get a confirmation by email. Prefer to write first? {{email}}. Prefer WhatsApp? {{wa}}."},

  {id:"timeline", faq:false, k:["how long","timeline","deadline","days","weeks","delivery","turnaround","how quickly","fast"],
   q:"",
   a:"It depends on scope — one funnel is a very different job from a full CRM plus AI agents. You'll get a real timeline once Samuel knows what's needed, usually right after the first call — book it on {{cal}}. He won't invent one."},

  {id:"tools", faq:true, k:["tools","tool","stack","platform","software","gohighlevel","ghl","make","zapier","n8n","stripe","webhook","api"],
   q:"What tools do you work with?",
   a:"GoHighLevel is the main platform. Around it: Make.com, Zapier, n8n, webhooks and APIs, Stripe for payments, Google Drive, OpenAI Whisper, JSON2Video and Metricool in content automations, plus Lovable and custom HTML/CSS for landing pages."},

  {id:"ai", faq:true, k:["ai","chatbot","chat agent","voice","conversational","assistant","bot","agents"],
   q:"Do you build AI agents?",
   a:"Yes — conversational and voice AI: lead qualification, customer support, appointment booking, call routing and follow-up. Recent builds include an HVAC lead-qualification agent that books appointments, and a website chat agent that answers FAQs and hands off to a person when it should."},

  {id:"experience", faq:true, k:["experience","years","background","cv","resume","education","degree","university","studied"],
   q:"How long have you been doing this?",
   a:"About four years of remote experience, working as a freelance CRM and automation specialist since 2022. I studied Computer Science at the University of Ibadan and graduated with a B.Sc. in 2023. The {{cv}} is on this site."},

  {id:"location", faq:false, k:["where","located","location","based","country","timezone","nigeria","lagos","remote","languages"],
   q:"",
   a:"Lagos, Nigeria — remote for clients anywhere, working in WAT. I work in English, and this site and I also speak French and Spanish."},

  {id:"contact", faq:false, k:["contact","email","mail","whatsapp","phone","number","reach"],
   q:"",
   a:"Email: {{email}} · {{wa}} · phone +234 708 311 4946. There's also the {{contact}} page with a short form."},

  {id:"work", faq:false, k:["projects","project","portfolio","examples","case study","builds","build","samples","reviews","testimonials","clients","your work"],
   q:"",
   a:"There are 13 real projects and a full case study: an HVAC lead-qualification agent, a dermatology clinic booking page, an eye clinic site, a roofing site and a coaching onboarding system among them. All of it is on the {{projects}} page, with six Upwork reviews on the home page."},

  {id:"process", faq:true, k:["process","how does it work","how do you work","steps","get started","getting started","begin"],
   q:"What does working together look like?",
   a:"Usually: a short call to understand the problem, then a written plan and scope, build in stages, testing, and handover with documentation. You see it working before anything goes live."},

  {id:"industries", faq:false, k:["industries","industry","niche","niches","who do you work with","clinics","contractors","home services","coaching","agencies"],
   q:"",
   a:"Mainly service businesses: clinics and healthcare, contractors and home services, coaching and agencies. The pattern is the same each time — leads come in, get qualified, booked and followed up without anyone having to remember to do it."},

  {id:"support", faq:true, k:["support","maintenance","after launch","documentation","handover","fix","fixes","changes","updates"],
   q:"Can you fix or take over an existing GoHighLevel account?",
   a:"Yes. Several of my reviews come from exactly that — troubleshooting broken workflows and making sure everything is tested and working before handover. Every build is documented, and ongoing support is agreed per project."},

  {id:"audit", faq:false, k:["free call","free audit","audit","is the call free","cost of the call","charges for the call","consultation free"],
   q:"",
   a:"Yes. The first call is free and it runs 30 minutes — book a slot on {{cal}}. If you'd rather not talk yet, send a short brief from the {{contact}} page and you'll get a reply with the next steps."},

  {id:"reply", faq:false, k:["how fast do you reply","reply time","respond","response time","how soon","when will you reply","hear back"],
   q:"",
   a:"Samuel replies as soon as he can. Booking a call on {{cal}} is faster than waiting on an email — you can see his free slots straight away."},

  {id:"ownership", faq:false, k:["do i own","ownership","who owns","own the system","own the account","copyright","source"],
   q:"",
   a:"Samuel will explain ownership clearly before any work begins rather than have me guess at it. Easiest is to ask on the call — {{cal}} — or write to {{email}}."},

  {id:"deposit", faq:false, k:["deposit","payment terms","how do i pay","payment method","invoice","pay upfront","installment","instalment"],
   q:"",
   a:"Payment terms come with the quote, in writing, before anything starts. To get a quote, book a call on {{cal}} or send a brief from the {{contact}} page."},

  {id:"ghlcost", faq:false, k:["do i pay for gohighlevel","who pays for gohighlevel","ghl subscription","software cost","licence","license"],
   q:"",
   a:"GoHighLevel is a separate subscription from the work itself. What the project needs — and whose account it should sit under — is confirmed on the call: {{cal}}."},

  {id:"sms", faq:false, k:["sms registration","messaging compliance","a2p","10dlc","sms rules","text message compliance"],
   q:"",
   a:"Messaging rules and registration depend on the country and the business, so this is one to go through properly rather than have me guess. {{cal}} shows the next free slot."},

  {id:"agency", faq:false, k:["agency","white label","white-label","reseller","saas","sub-accounts","for my clients"],
   q:"",
   a:"That depends on the project — worth asking directly. A short call on {{cal}} covers it, and the white-label case study on the {{projects}} page shows the kind of build that would involve."},

  {id:"bot", faq:false, k:["are you a bot","are you real","are you human","real person","robot"],
   q:"",
   a:"I'm an automated assistant built into this site — not Samuel, and not a live chat. I answer only from information on this site, and anything I miss is better sent straight to {{email}}."},

  {id:"greet", faq:false, k:["hi","hello","hey","good morning","good afternoon","good evening"],
   q:"",
   a:"Hello! Ask me about Samuel's services, tools, pricing, timelines or how to start — or book a call straight away on {{cal}}."},

  {id:"thanks", faq:false, k:["thanks","thank you","appreciate","cheers"],
   q:"",
   a:"Happy to help. If you'd rather talk to Samuel himself, {{email}} reaches him directly."}
];
