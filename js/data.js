/* =====================================================================
   PORTFOLIO DATA  —  edit this file only; the site renders from it.
   Anything left as "" or null is hidden automatically (no broken links).
   Search for "TODO" to find the details you still need to fill in.
===================================================================== */

window.PORTFOLIO = {

  name: "Muhammad Qasim Mustansar",
  initials: "QM",
  role: "AI/ML Engineer & Back-end Developer",
  location: "Pakistan",
  introduction:
    "I build intelligent applications by combining machine learning, generative AI and modern web engineering — from data pipelines and models to APIs and polished interfaces.",

  // Words that rotate in the hero headline
  rotatingWords: ["Machine Learning", "Generative AI", "RAG Systems", "FastAPI Backends", "React Interfaces"],

  profileImage: "./assets/images/Qasim_img.jpeg",   // TODO: add your photo here (square, 800x800+)
  resume: "./assets/resume/Muhammad_Qasim_Mustansar_AI Engineer_resume.pdf", // TODO: add your PDF CV here

  contact: {
    email: "qasimmustansarofficial@gmail.com",     // TODO: your professional email
    github: "https://github.com/MuhammadQasimMustansar",    // TODO: https://github.com/your-username
    linkedin: "https://www.linkedin.com/in/muhammad-qasim-mustansar6678/",  // TODO: https://linkedin.com/in/your-profile
    // Optional: paste a free Formspree / Web3Forms endpoint to make the form send directly.
    // If empty, the form opens the visitor's email app with the message pre-filled.
    formEndpoint: ""
  },

  about: [
    "I am a Computer Science student building my career in Artificial Intelligence, Machine Learning and Full-Stack Development.",
    "Through the NIAI AI/ML training programme at NETSOL Technologies Pakistan, I have been developing hands-on skills in data preprocessing, feature engineering, model evaluation and deep learning.",
    "I enjoy owning a problem end to end: shaping the data, training and validating a model, exposing it through a backend API and presenting it in a clean, usable interface. My current focus is Generative AI, Retrieval-Augmented Generation and predictive-maintenance systems."
  ],

  focusAreas: [
    { title: "AI & Machine Learning", text: "Data preprocessing, supervised learning, model evaluation and deep learning fundamentals." },
    { title: "Generative AI & RAG", text: "LLM-powered assistants, embeddings, vector search and retrieval pipelines." },
    { title: "Full-Stack Engineering", text: "REST APIs with FastAPI, relational databases and responsive React / JavaScript front ends." }
  ],

  // Numbers shown in the hero strip are computed from real data below (no invented metrics).

  tools: [
    { id: "ml", label: "AI / ML", blurb: "Data science, classical ML and deep learning.", items: [
      ["Python", "python", "3776AB"], ["NumPy", "numpy", "013243"], ["Pandas", "pandas", "150458"],
      ["Scikit-learn", "scikitlearn", "F7931E"], ["TensorFlow", "tensorflow", "FF6F00"],
      ["Matplotlib", "matplotlib", "11557C"], ["Seaborn", "seaborn", "4C72B0"] ] },
    { id: "genai", label: "Generative AI", blurb: "LLM applications and retrieval pipelines.", items: [
      ["LangChain", "langchain", "1C3C3C"], ["ChromaDB", "chroma", "FF6F00"], ["FAISS", "faiss", "00599C"],
      ["Hugging Face", "huggingface", "FFD21E"], ["Groq", "groq", "F55036"] ] },
    { id: "backend", label: "Backend & Data", blurb: "APIs, services and databases.", items: [
      ["FastAPI", "fastapi", "009688"], ["Node.js", "nodedotjs", "5FA04E"], ["PostgreSQL", "postgresql", "4169E1"],
      ["SQLite", "sqlite", "003B57"], ["MongoDB", "mongodb", "47A248"] ] },
    { id: "frontend", label: "Frontend", blurb: "Responsive, accessible interfaces.", items: [
      ["HTML5", "html5", "E34F26"], ["CSS3", "css", "663399"], ["JavaScript", "javascript", "F7DF1E"], ["React", "react", "61DAFB"] ] },
    { id: "devtools", label: "Developer Tools", blurb: "Version control, notebooks and automation.", items: [
      ["Git", "git", "F05032"], ["GitHub", "github", "181717"], ["VS Code", "visualstudiocode", "007ACC"],
      ["Jupyter", "jupyter", "F37626"], ["n8n", "n8n", "EA4B71"] ] }
  ],

  experience: [
    {
      type: "AI / ML Training",
      title: "AI/ML Trainee",
      org: "NETSOL Technologies Pakistan — NIAI Program",
      date: "",                       // TODO: e.g. "Jun 2026 — Present"
      status: "Completed",              // TODO: update to "Completed" when finished
      summary: "Industry-oriented training in Artificial Intelligence and Machine Learning, combining structured learning with practical implementation.",
      points: [
        "Data preprocessing, cleaning and feature engineering using practical datasets.",
        "Training and evaluating machine learning models with appropriate validation metrics.",
        "Deep learning fundamentals and hands-on implementation.",
        "Applying concepts through portfolio projects, including TransitGuard AI and a RAG document question-answering application."
      ],
      milestones: [   // TODO: replace with your real milestones / dates
        { label: "Joined NIAI programme", date: "" },
        { label: "Machine learning module", date: "" },
        { label: "Deep learning module", date: "" },
        { label: "Capstone / final project", date: "" }
      ],
      tags: ["Python", "Machine Learning", "Deep Learning", "Data Science"]
    },
   {
  type: "Internship",
  title: "AI/ML Intern",
  org: "NETSOL Technologies",
  date: "",                        // TODO: Add internship duration
  status: "Ongoing",             // Update if currently ongoing
  summary: "Worked as an AI/ML Intern at NETSOL Technologies, gaining hands-on experience in artificial intelligence, machine learning and deep learning through practical projects and industry-oriented learning.",
  points: [
    "Applied Python and machine learning techniques to practical AI problems.",
    "Worked on data preprocessing, feature engineering, model training and evaluation.",
    "Explored deep learning concepts and neural network architectures.",
    "Collaborated on an AI/ML capstone project focused on predictive maintenance."
  ],
  milestones: [
  { label: "Joined NETSOL Technologies as an AI/ML Intern", date: "" },
  { label: "Started NIAI (NETSOL Institute of Artificial Intelligence) programme", date: "" },
  { label: "Completed Machine Learning training", date: "" },
  { label: "Started Deep Learning training", date: "" },
  { label: "Proposed and received approval for TransitGuard AI capstone", date: "" },
  { label: "Started capstone project development", date: "" }
],
  tags: ["AI", "Machine Learning", "Deep Learning", "Python", "Internship"]
  }
  ],

  projects: [
    {
      id: "transitguard",
      name: "TransitGuard AI",
      subtitle: "Predictive Maintenance Platform",
      category: "Machine Learning",
      status: "In Development",
      summary: "An AI-powered platform that predicts whether an access-control / turnstile gate will need corrective maintenance within the next seven days.",
      github: "https://github.com/MuhammadQasimMustansar/TransitGuard_AI", demo: "https://github.com/MuhammadQasimMustansar/TransitGuard_AI",             // TODO: add repository / demo links
      screenshots: [],                  // TODO: e.g. ["./assets/projects/transitguard-1.png"]
      stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "FastAPI", "React", "PostgreSQL"],
      problem: "Turnstile and access-control gates fail without warning, causing queues, downtime and expensive emergency repairs. Maintenance is usually scheduled by fixed intervals or after a failure, so healthy gates get serviced too early and failing ones too late.",
      solution: "A supervised classification model that scores every gate on its likelihood of needing corrective maintenance in the next 7 days, surfaced in a dashboard so technicians can prioritise the right gates before they fail.",
      architecture: ["Gate event & maintenance logs", "Feature engineering (Pandas)", "ML model (Scikit-learn)", "FastAPI prediction service", "PostgreSQL", "React dashboard"],
      sections: [
        { title: "Dataset & feature engineering", points: [
          "Historical gate usage and maintenance records form the training data.",
          "Rolling-window features capture recent usage and fault behaviour per gate.",
          "Target label: corrective maintenance required within the next 7 days.",
          "Time-aware train/validation split to avoid leaking future information." ] },
        { title: "Machine learning approach", points: [
          "Baseline models compared with Scikit-learn before choosing a final model.",
          "Class imbalance handled explicitly, since failures are rare events.",
          "Evaluated with precision, recall and F1 rather than accuracy alone." ] },
        { title: "Backend & frontend", points: [
          "FastAPI exposes prediction endpoints with validated request schemas.",
          "PostgreSQL stores gates, predictions and maintenance history.",
          "React dashboard ranks gates by risk and shows the contributing factors." ] }
      ],
      note: "Currently in development using synthetic data. This is a portfolio capstone project and has not been deployed in a production transit environment."
    },
    {
      id: "rag",
      name: "Document Q&A — RAG Application",
      subtitle: "Retrieval-Augmented Generation",
      category: "Generative AI",
      status: "In Development",
      summary: "A question-answering application that reads PDF documents and answers questions using only the retrieved context from those files.",
      github: "https://github.com/MuhammadQasimMustansar/Research-paper-summary-generator", demo: "https://github.com/MuhammadQasimMustansar/Research-paper-summary-generator",             // TODO
      screenshots: [  "./assets/projects/rag_img_1.png",
                      "./assets/projects/rag_img_2.png"],                  // TODO
      stack: ["Python", "LangChain", "ChromaDB", "Hugging Face Embeddings", "Groq API", "FastAPI", "React"],
      problem: "Reading long PDFs to find one answer is slow, and a plain LLM may hallucinate details that are not in the document at all.",
      solution: "A retrieval pipeline that splits documents into chunks, embeds them into a vector database, retrieves the most relevant passages for each question and passes only that context to an LLM to generate a grounded answer.",
      architecture: ["PDF upload", "Chunking", "Embeddings (Hugging Face)", "ChromaDB vector store", "LangChain retriever", "Groq LLM", "Answer + sources"],
      sections: [
        { title: "PDF processing & chunking", points: [
          "Text is extracted from uploaded PDFs and cleaned.",
          "Documents are split into overlapping chunks so context is not cut mid-idea." ] },
        { title: "Embeddings & vector database", points: [
          "Hugging Face embedding models convert chunks into vectors.",
          "ChromaDB stores vectors for fast similarity search." ] },
        { title: "Retrieval pipeline & LLM", points: [
          "LangChain retrieves the top-k relevant chunks for each question.",
          "Groq-hosted LLM answers using only the retrieved context.",
          "Prompting instructs the model to say when the answer is not in the document." ] },
        { title: "Backend & frontend", points: [
          "FastAPI endpoints for upload, indexing and querying.",
          "React interface for uploading documents and chatting with them." ] }
      ],
      note: "Project is in active development."
    }
  ],

  education: [
    {
      degree: "BS Computer Science",
      institution: "Government Islamia Graduate College Civil Lines Lahore",
      detail: "Affiliated with the University of the Punjab",
      start: "2023",          // TODO: e.g. "2023"
      end: "2027",            // TODO: expected graduation e.g. "2027"
      status: "Final year",          // TODO: e.g. "Ongoing" or "Completed"
      focus: ["Programming", "Databases", "Software Engineering", "Data Structures", "AI & Machine Learning"] // TODO: adjust to your actual coursework
    }
  ],

  certifications: [
    { title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", issuer: "Oracle", status: "earned", image: "./assets/certificates/oracle_certificate_1.png", verify: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=1B2C3E1511AA7BE09C97D8031B190051B3D2E40E02ED05BCCA3E72E9F9CAEB66", year: "2025" },
    { title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional", issuer: "Oracle", status: "earned", image: "./assets/certificates/oracle_certificate_2.png", verify: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=066F53D2B0B53F46A13CA7DFEEB7031F346E21ACC2477E5804A7F09067AF977A", year: "2025" },
    { title: "Digital Marketing Foundation", issuer: "Coursera", status: "earned", image: "./assets/certificates/coursera.png", verify: "https://www.coursera.org/account/accomplishments/verify/JL6ZWO4WZKCH", year: "2025" },
  ]
};
