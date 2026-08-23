export const featuredProjects = [
  {
    id: "idss",
    number: "01",
    title: "Intelligent Driver Safety System",
    shortTitle: "IDSS",
    category: "AI / COMPUTER VISION / IoT",
    tagline: "Real-time edge telemetry, vision-based fatigue detection, and automated emergency dispatch.",
    description: "An AI-powered driver safety system engineered to detect drowsiness and accidental collision events in real time while providing telemetry tracking and emergency escalation protocols.",
    technologies: ["Python", "OpenCV", "Deep Learning", "Flask", "WebSocket", "ESP32-CAM", "GPS", "MPU6050"],
    features: [
      "Driver drowsiness & eye-closure detection using facial landmarks and CNNs",
      "Accident and sudden collision detection using MPU6050 accelerometer/gyroscope",
      "Live GPS coordinate tracking and geo-fencing",
      "Emergency physical panic switch mechanism",
      "Automatic emergency calling and dispatch alerts",
      "Cloud-based telemetry dashboard and WebSockets streaming",
      "Hardware integration with ESP32-CAM microcontroller"
    ],
    problem: "Driver fatigue and delayed emergency response remain leading causes of road transit fatalities. Many existing solutions are either isolated dashcams without active safety reflexes or proprietary automotive systems not accessible to standard vehicles.",
    solution: "Built a unified IoT and computer vision apparatus pairing an ESP32-CAM with an edge/cloud inference server. The system computes real-time Eye Aspect Ratio (EAR) and head pose variance while monitoring 3-axis G-forces. When critical thresholds are breached, emergency protocols trigger automatically with live GPS coordinates.",
    architecture: [
      "Edge Node: ESP32-CAM streams driver cabin feed over Wi-Fi/WebSocket; MPU6050 collects inertial data.",
      "Inference Pipeline: Flask backend applies facial landmark analysis and CNN eye-closure classification at 30 FPS.",
      "Telemetry Engine: GPS module transmits coordinate batches to the server for live route tracing.",
      "Emergency Subsystem: Automated GSM/cloud trigger sends alerts to designated emergency contacts upon impact detection."
    ],
    challenges: "Handling variable cabin lighting conditions (night-time IR vs. harsh glare) while maintaining low-latency inference on video streams without overloading the edge microcontroller.",
    learnings: "Deepened practical knowledge in hardware-software interfacing, optimizing computer vision models for edge constraints, and building fault-tolerant emergency trigger routines.",
    githubUrl: "https://github.com/Sahi76y",
    demoUrl: null,
    previewType: "dashboard",
    sketchImage: "/src/assets/images/idss-sketch.jpg"
  },
  {
    id: "codeguard-ai",
    number: "02",
    title: "CodeGuard AI",
    shortTitle: "CodeGuard AI",
    category: "AI / SOFTWARE ENGINEERING",
    tagline: "Static AST inspection coupled with machine learning heuristics for code quality and pattern detection.",
    description: "An AI-assisted code analysis platform designed to review source code, identify quality issues, detect potential bugs, and provide actionable improvement suggestions.",
    technologies: ["Python", "Machine Learning", "Static Analysis", "AI Heuristics", "AST Parser", "FastAPI"],
    features: [
      "Comprehensive code quality and style analysis",
      "Maintainability and cyclomatic complexity checks",
      "Early bug and vulnerability detection",
      "AI-assisted code review and contextual suggestions",
      "Actionable refactoring recommendations",
      "AI-assisted analysis of patterns commonly associated with generated code (without misleading 100% claims)"
    ],
    problem: "As modern codebases expand and AI-generated snippets become pervasive, developers face challenges in maintaining architectural consistency, avoiding subtle logic smells, and auditing generated code patterns for security.",
    solution: "Developed an analysis platform combining abstract syntax tree (AST) static parsing with machine learning models trained on code quality heuristics. It audits complexity, flags anti-patterns, and highlights generated-code idioms with transparent confidence metrics.",
    architecture: [
      "Lexical & AST Engine: Python AST parser parses syntax trees to extract cyclomatic complexity, coupling, and depth.",
      "Heuristic Classifier: ML models evaluate token distributions and repetitive syntactic patterns.",
      "Review Synthesizer: Maps identified smells to targeted refactoring recommendations and diff previews."
    ],
    challenges: "Formulating balanced heuristic thresholds so the analysis delivers actionable, high-precision findings without drowning the developer in false-positive warnings.",
    learnings: "Gained thorough understanding of compiler front-ends, AST manipulation, and how to calibrate ML classification outputs for developer tooling.",
    githubUrl: "https://github.com/Sahi76y",
    demoUrl: null,
    previewType: "code-analysis",
    sketchImage: "/src/assets/images/codeguard-sketch.jpg"
  },
  {
    id: "smart-attendance",
    number: "03",
    title: "Smart Attendance System",
    shortTitle: "Smart Attendance",
    category: "COMPUTER VISION / MACHINE LEARNING",
    tagline: "Automated, contactless biometric verification with real-time face recognition.",
    description: "A camera-based attendance system that uses machine learning and computer vision to identify registered individuals and automatically record attendance.",
    technologies: ["Python", "OpenCV", "Machine Learning", "Computer Vision", "Face Embeddings", "SQLite"],
    features: [
      "Camera-based biometric identification",
      "Automated attendance recording with timestamps",
      "Multi-face detection and recognition pipeline",
      "Real-time video frame processing",
      "Attendance log management and exportable records"
    ],
    problem: "Manual roll-calls and physical fingerprint scanners are time-consuming, prone to proxy attendance, and inefficient in institutional lecture environments.",
    solution: "Created an automated vision system that captures classroom/entryway camera streams, aligns facial features, compares 128D facial embeddings against a registered database, and securely records attendance records.",
    architecture: [
      "Video Stream: Ingests frames from IP camera or connected webcam via OpenCV.",
      "Detection & Alignment: Haar Cascade / MTCNN locates faces and aligns ocular landmarks.",
      "Recognition Engine: Computes euclidean distance across embedding vectors for authenticated identification.",
      "Database Ledger: Logs verified identity, confidence score, and timestamp to a structured relational table."
    ],
    challenges: "Handling angle variations, partial occlusions (e.g. glasses, face masks), and preventing duplicate attendance logs for the same session.",
    learnings: "Mastered facial recognition pipelines, feature embedding spaces, and real-time video batching strategies.",
    githubUrl: "https://github.com/Sahi76y",
    demoUrl: null,
    previewType: "vision-pipeline",
    sketchImage: "/src/assets/images/attendance-sketch.jpg"
  },
  {
    id: "drugsculptor",
    number: "04",
    title: "DrugSculptor",
    shortTitle: "DrugSculptor",
    subtitle: "From Drug-Likeness to Drug Effectiveness",
    category: "AI / MACHINE LEARNING / COMPUTATIONAL SCIENCE",
    tagline: "Computational screening and property prediction for molecular candidates.",
    description: "An AI-driven virtual drug screening project exploring computational approaches for analysing drug candidates and predicting relevant physicochemical properties.",
    technologies: ["Python", "Machine Learning", "Deep Learning", "Data Science", "RDKit", "Cheminformatics"],
    features: [
      "Molecular descriptor computation and fingerprint generation",
      "Drug-likeness scoring (Lipinski's Rule of Five compliance)",
      "Predictive modeling for bioactivity and effectiveness",
      "Exploratory chemical property visualization",
      "Data-driven screening pipeline for candidate compounds"
    ],
    problem: "Traditional drug discovery cycles are exceptionally resource-heavy and slow. Early-stage candidate filtering requires rapid computational estimation of molecular stability, bioavailability, and binding potential.",
    solution: "Constructed a machine learning pipeline that ingests SMILES chemical representations, computes molecular descriptors, and applies regression/classification models to score drug-likeness and predict candidate viability.",
    architecture: [
      "SMILES Parsing: Molecular structures parsed to calculate topological, geometric, and electro-topological descriptors.",
      "Feature Engineering: Molecular fingerprints (Morgan/ECFP) transformed into feature vectors.",
      "Predictive Layer: Random Forest and Neural Networks predict target property metrics and effectiveness scores."
    ],
    challenges: "Translating chemical graph structures into high-dimensional feature representations without losing stereochemical nuances.",
    learnings: "Explored computational biology, cheminformatics libraries like RDKit, and rigorous cross-validation techniques on sparse scientific datasets.",
    githubUrl: "https://github.com/Sahi76y",
    demoUrl: null,
    previewType: "molecular-analytics",
    sketchImage: "/src/assets/images/drugsculptor-sketch.jpg"
  }
];

export const projectArchive = [
  {
    id: "breast-cancer-segmentation",
    title: "Breast Cancer Segmentation",
    category: "Deep Learning / Medical Imaging",
    description: "Deep Learning based medical image segmentation system for identifying and accurately segmenting breast cancer lesions from scans.",
    technologies: ["Deep Learning", "CNN", "U-Net", "Medical Imaging", "PyTorch"],
    year: "2025",
    githubUrl: "https://github.com/Sahi76y"
  },
  {
    id: "facial-emotion-detection",
    title: "Facial Emotion Detection",
    category: "Computer Vision / Deep Learning",
    description: "CNN-based computer vision system for classifying human facial expressions and emotional states in real-time video streams.",
    technologies: ["Python", "CNN", "OpenCV", "Deep Learning", "TensorFlow"],
    year: "2024",
    githubUrl: "https://github.com/Sahi76y"
  },
  {
    id: "movie-recommendation-system",
    title: "Movie Recommendation System",
    category: "Machine Learning / Algorithms",
    description: "Personalised recommendation engine utilizing K-Nearest Neighbours and collaborative filtering based on user preference vectors.",
    technologies: ["Python", "KNN", "Collaborative Filtering", "Scikit-Learn", "Pandas"],
    year: "2024",
    githubUrl: "https://github.com/Sahi76y"
  },
  {
    id: "futurewise",
    title: "FutureWise",
    category: "AI / Web Applications",
    description: "AI-based career mentorship platform providing personalised career recommendations, path trajectories, and actionable skill-gap analysis.",
    technologies: ["Python", "Streamlit", "Machine Learning", "NLP"],
    year: "2024",
    githubUrl: "https://github.com/Sahi76y"
  },
  {
    id: "solar-explorer",
    title: "Solar Explorer",
    category: "Frontend / Creative Engineering",
    description: "Interactive solar system web simulation featuring mathematically accurate orbital mechanics, animated celestial bodies, and planetary data.",
    technologies: ["HTML", "CSS", "HAML", "SCSS", "JavaScript"],
    year: "2023",
    githubUrl: "https://github.com/Sahi76y"
  }
];
