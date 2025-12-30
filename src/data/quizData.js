const quizData = {

  // ===================== DATA SCIENTIST =====================
  "Data Scientist": {
    keywords: ["python", "Python", "pandas", "numpy", "machine learning", "statistics", "data"],
    questions: [
      {
        question: "Which Python library is used for data manipulation?",
        options: ["NumPy", "Pandas", "TensorFlow", "Matplotlib"],
        answer: "Pandas"
      },
      {
        question: "What does overfitting mean?",
        options: [
          "Model performs well on training data only",
          "Model performs well on test data",
          "Model has less data",
          "Model trains slowly"
        ],
        answer: "Model performs well on training data only"
      },
      {
        question: "Which algorithm is supervised?",
        options: ["K-Means", "Linear Regression", "Apriori", "PCA"],
        answer: "Linear Regression"
      },
      {
        question: "Which metric evaluates classification?",
        options: ["Accuracy", "MSE", "RMSE", "MAE"],
        answer: "Accuracy"
      },
      {
        question: "What is NumPy mainly used for?",
        options: ["Databases", "Arrays & math", "Web apps", "APIs"],
        answer: "Arrays & math"
      },
      {
        question: "What is missing data handling called?",
        options: ["Cleaning", "Normalization", "Scaling", "Indexing"],
        answer: "Cleaning"
      },
      {
        question: "Which plot shows data distribution?",
        options: ["Histogram", "Bar chart", "Pie chart", "Scatter plot"],
        answer: "Histogram"
      },
      {
        question: "What is dependent variable?",
        options: ["Output", "Input", "Constant", "Noise"],
        answer: "Output"
      },
      {
        question: "Which library is for ML?",
        options: ["Scikit-learn", "Flask", "Django", "OpenCV"],
        answer: "Scikit-learn"
      },
      {
        question: "What is feature scaling?",
        options: [
          "Normalizing data",
          "Removing data",
          "Sorting data",
          "Encrypting data"
        ],
        answer: "Normalizing data"
      }
    ]
  },

  // ===================== FULL STACK DEVELOPER =====================
  "Full Stack Developer": {
    keywords: ["html", "css", "javascript", "react", "node", "mongodb"],
    questions: [
      {
        question: "HTML is used for?",
        options: ["Structure", "Styling", "Logic", "Database"],
        answer: "Structure"
      },
      {
        question: "Which language is used for styling?",
        options: ["HTML", "CSS", "JS", "PHP"],
        answer: "CSS"
      },
      {
        question: "Which HTTP method updates data?",
        options: ["GET", "POST", "PUT", "DELETE"],
        answer: "PUT"
      },
      {
        question: "What is React?",
        options: ["Framework", "Library", "Database", "Language"],
        answer: "Library"
      },
      {
        question: "Node.js is used for?",
        options: ["Backend", "Frontend", "Styling", "Database"],
        answer: "Backend"
      },
      {
        question: "Which database is NoSQL?",
        options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
        answer: "MongoDB"
      },
      {
        question: "What does MERN stand for?",
        options: [
          "Mongo Express React Node",
          "MySQL Express React Node",
          "Mongo Ember React Node",
          "None"
        ],
        answer: "Mongo Express React Node"
      },
      {
        question: "Which hook manages state?",
        options: ["useEffect", "useState", "useRef", "useMemo"],
        answer: "useState"
      },
      {
        question: "Which tag creates a link?",
        options: ["<a>", "<link>", "<href>", "<url>"],
        answer: "<a>"
      },
      {
        question: "CSS Flexbox is used for?",
        options: ["Layout", "Logic", "Data", "Security"],
        answer: "Layout"
      }
    ]
  },

  // ===================== AI ENGINEER =====================
  "AI Engineer": {
    keywords: ["ai", "AI" , "ML", "neural", "deep learning", "tensorflow", "pytorch"],
    questions: [
      {
        question: "AI stands for?",
        options: ["Artificial Intelligence", "Automated Input", "Advanced Internet", "None"],
        answer: "Artificial Intelligence"
      },
      {
        question: "Neural networks are inspired by?",
        options: ["Human brain", "Computer", "Internet", "Database"],
        answer: "Human brain"
      },
      {
        question: "Deep learning is a subset of?",
        options: ["AI", "Web Dev", "Cyber Security", "Cloud"],
        answer: "AI"
      },
      {
        question: "Which is an AI framework?",
        options: ["TensorFlow", "React", "Laravel", "Spring"],
        answer: "TensorFlow"
      },
      {
        question: "What is backpropagation?",
        options: [
          "Error optimization",
          "Data loading",
          "Model deployment",
          "Encryption"
        ],
        answer: "Error optimization"
      },
      {
        question: "Which is unsupervised?",
        options: ["K-Means", "Linear Regression", "Logistic Regression", "SVM"],
        answer: "K-Means"
      },
      {
        question: "ReLU is a?",
        options: ["Activation function", "Loss function", "Optimizer", "Dataset"],
        answer: "Activation function"
      },
      {
        question: "Which handles images?",
        options: ["CNN", "RNN", "GAN", "ANN"],
        answer: "CNN"
      },
      {
        question: "Which handles sequences?",
        options: ["RNN", "CNN", "ANN", "KNN"],
        answer: "RNN"
      },
      {
        question: "Loss function measures?",
        options: ["Error", "Accuracy", "Speed", "Memory"],
        answer: "Error"
      }
    ]
  },

  // ===================== CLOUD COMPUTING =====================
  "Cloud Computing": {
    keywords: ["cloud", "aws", "azure", "gcp"],
    questions: [
      {
        question: "Cloud computing provides?",
        options: ["On-demand resources", "Hardware only", "Offline storage", "LAN"],
        answer: "On-demand resources"
      },
      {
        question: "AWS is owned by?",
        options: ["Amazon", "Google", "Microsoft", "IBM"],
        answer: "Amazon"
      },
      {
        question: "Which is a cloud service model?",
        options: ["IaaS", "HTTP", "FTP", "LAN"],
        answer: "IaaS"
      },
      {
        question: "Azure belongs to?",
        options: ["Microsoft", "Amazon", "Google", "Meta"],
        answer: "Microsoft"
      },
      {
        question: "Pay-as-you-go means?",
        options: [
          "Pay for usage",
          "Pay yearly",
          "Free forever",
          "One-time fee"
        ],
        answer: "Pay for usage"
      },
      {
        question: "Which is NOT cloud?",
        options: ["Local server", "AWS", "Azure", "GCP"],
        answer: "Local server"
      },
      {
        question: "Cloud storage example?",
        options: ["S3", "RAM", "CPU", "Cache"],
        answer: "S3"
      },
      {
        question: "Which provides scalability?",
        options: ["Cloud", "LAN", "Desktop", "USB"],
        answer: "Cloud"
      },
      {
        question: "Which service runs code?",
        options: ["EC2", "Lambda", "S3", "RDS"],
        answer: "Lambda"
      },
      {
        question: "Cloud reduces?",
        options: ["Cost", "Performance", "Speed", "Security"],
        answer: "Cost"
      }
    ]
  },

  // ===================== CYBER SECURITY =====================
  "Cyber Security": {
    keywords: ["security", "encryption", "malware", "firewall", "hacking"],
    questions: [
      {
        question: "What is malware?",
        options: ["Malicious software", "Hardware", "OS", "Firewall"],
        answer: "Malicious software"
      },
      {
        question: "Firewall is used for?",
        options: ["Network security", "Storage", "Design", "Programming"],
        answer: "Network security"
      },
      {
        question: "HTTPS provides?",
        options: ["Secure communication", "Speed", "Graphics", "Storage"],
        answer: "Secure communication"
      },
      {
        question: "Encryption is?",
        options: ["Data protection", "Compression", "Deletion", "Backup"],
        answer: "Data protection"
      },
      {
        question: "Phishing attacks aim to?",
        options: ["Steal data", "Improve security", "Backup files", "Optimize code"],
        answer: "Steal data"
      },
      {
        question: "Strong password means?",
        options: ["Complex", "Short", "Name", "1234"],
        answer: "Complex"
      },
      {
        question: "Which is a cyber attack?",
        options: ["DDoS", "Backup", "Update", "Upgrade"],
        answer: "DDoS"
      },
      {
        question: "Two-factor authentication adds?",
        options: ["Security", "Speed", "Memory", "Cost"],
        answer: "Security"
      },
      {
        question: "Antivirus protects from?",
        options: ["Viruses", "Power failure", "Heat", "Lag"],
        answer: "Viruses"
      },
      {
        question: "Ethical hacking means?",
        options: [
          "Legal hacking",
          "Illegal hacking",
          "Data theft",
          "Spying"
        ],
        answer: "Legal hacking"
      }
    ]
  },
  // ===================== Flutter Engineer  =====================
  "Flutter Engineer": {
  keywords: ["flutter", "dart", "mobile", "android", "ios"],
  questions: [
    {
      question: "Flutter is developed by?",
      options: ["Google", "Facebook", "Microsoft", "Apple"],
      answer: "Google"
    },
    {
      question: "Flutter apps are written in which language?",
      options: ["Java", "Kotlin", "Dart", "Swift"],
      answer: "Dart"
    },
    {
      question: "What is a Widget in Flutter?",
      options: [
        "UI component",
        "Database",
        "Function",
        "API"
      ],
      answer: "UI component"
    },
    {
      question: "Which widget is immutable?",
      options: [
        "StatelessWidget",
        "StatefulWidget",
        "InheritedWidget",
        "Container"
      ],
      answer: "StatelessWidget"
    },
    {
      question: "Which widget allows scrolling?",
      options: [
        "ListView",
        "Column",
        "Row",
        "Stack"
      ],
      answer: "ListView"
    },
    {
      question: "Hot Reload is used to?",
      options: [
        "Update UI instantly",
        "Restart app",
        "Compile code",
        "Deploy app"
      ],
      answer: "Update UI instantly"
    },
    {
      question: "Flutter uses which rendering engine?",
      options: ["Skia", "WebGL", "Canvas", "OpenGL"],
      answer: "Skia"
    },
    {
      question: "Which widget aligns children vertically?",
      options: ["Column", "Row", "Stack", "Grid"],
      answer: "Column"
    },
    {
      question: "Flutter supports which platforms?",
      options: [
        "Android & iOS",
        "Android only",
        "iOS only",
        "Web only"
      ],
      answer: "Android & iOS"
    },
    {
      question: "Which command creates a new Flutter project?",
      options: [
        "flutter create",
        "flutter init",
        "flutter new",
        "flutter start"
      ],
      answer: "flutter create"
    }
  ]
},
    // ===================== DevOps Engineer  =====================
"DevOps Engineer": {
  keywords: ["devops", "docker", "kubernetes", "ci", "cd", "jenkins"],
  questions: [
    {
      question: "DevOps primarily focuses on?",
      options: [
        "Collaboration",
        "Design",
        "Testing only",
        "Networking"
      ],
      answer: "Collaboration"
    },
    {
      question: "Docker is used for?",
      options: [
        "Containerization",
        "Virtual Machines",
        "Database",
        "Security"
      ],
      answer: "Containerization"
    },
    {
      question: "What is CI/CD?",
      options: [
        "Continuous Integration & Deployment",
        "Cloud Infrastructure",
        "Code Inspection",
        "Cyber Defense"
      ],
      answer: "Continuous Integration & Deployment"
    },
    {
      question: "Kubernetes is used for?",
      options: [
        "Container orchestration",
        "Monitoring",
        "Coding",
        "Database"
      ],
      answer: "Container orchestration"
    },
    {
      question: "Which tool is used for automation?",
      options: ["Jenkins", "GitHub", "Linux", "Node"],
      answer: "Jenkins"
    },
    {
      question: "What is a container?",
      options: [
        "Lightweight app package",
        "VM",
        "Server",
        "Network"
      ],
      answer: "Lightweight app package"
    },
    {
      question: "Which file defines Docker image?",
      options: ["Dockerfile", "package.json", "pom.xml", "yaml"],
      answer: "Dockerfile"
    },
    {
      question: "Which tool manages source control?",
      options: ["Git", "Docker", "Jenkins", "AWS"],
      answer: "Git"
    },
    {
      question: "Infrastructure as Code means?",
      options: [
        "Managing infra via code",
        "Manual setup",
        "Cloud only",
        "Security rule"
      ],
      answer: "Managing infra via code"
    },
    {
      question: "Which cloud service runs containers?",
      options: ["EKS", "S3", "EC2", "RDS"],
      answer: "EKS"
    }
  ]
},

"Blockchain Developer": {
  keywords: ["blockchain", "ethereum", "bitcoin", "solidity", "smart contract"],
  questions: [
    {
      question: "Blockchain is a?",
      options: [
        "Distributed ledger",
        "Centralized DB",
        "Server",
        "Application"
      ],
      answer: "Distributed ledger"
    },
    {
      question: "Bitcoin is a?",
      options: [
        "Cryptocurrency",
        "Programming language",
        "Framework",
        "Database"
      ],
      answer: "Cryptocurrency"
    },
    {
      question: "Ethereum supports?",
      options: [
        "Smart contracts",
        "Databases",
        "Operating systems",
        "Cloud services"
      ],
      answer: "Smart contracts"
    },
    {
      question: "Which language is used for Ethereum smart contracts?",
      options: ["Solidity", "Java", "Python", "C++"],
      answer: "Solidity"
    },
    {
      question: "Blockchain ensures data is?",
      options: [
        "Immutable",
        "Editable",
        "Temporary",
        "Private only"
      ],
      answer: "Immutable"
    },
    {
      question: "What is mining?",
      options: [
        "Validating transactions",
        "Writing code",
        "Creating UI",
        "Encrypting files"
      ],
      answer: "Validating transactions"
    },
    {
      question: "Which consensus mechanism is used by Bitcoin?",
      options: [
        "Proof of Work",
        "Proof of Stake",
        "Delegated Proof",
        "Byzantine"
      ],
      answer: "Proof of Work"
    },
    {
      question: "What is a block?",
      options: [
        "Group of transactions",
        "Server",
        "Wallet",
        "API"
      ],
      answer: "Group of transactions"
    },
    {
      question: "What is a wallet?",
      options: [
        "Stores private keys",
        "Stores coins physically",
        "Database",
        "Server"
      ],
      answer: "Stores private keys"
    },
    {
      question: "Blockchain is secure because of?",
      options: [
        "Cryptography",
        "Passwords",
        "Firewalls",
        "Cloud"
      ],
      answer: "Cryptography"
    }
  ]
}



};

export default quizData;