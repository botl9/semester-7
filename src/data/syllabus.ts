export interface Unit {
  unitNo: number;
  title: string;
  topics: string[];
}

export interface SubjectSyllabus {
  code: string;
  units: Unit[];
}

const syllabus: Record<string, SubjectSyllabus> = {
  'U23CS701': {
    code: 'U23CS701',
    units: [
      {
        unitNo: 1,
        title: 'Introduction & Architectures',
        topics: [
          'Characteristics & Properties of Distributed Systems',
          'Taxonomy - Types - Design goals - Transparency Issues',
          'Architectural Styles, System Architectures, Architectures vs Middleware, Self-Management',
          'Processes: Threads, Virtualization, Software Agents, Clients, Servers, Code Migration',
          'Communication: IPC, RPC, RMI, Message-Oriented, Stream-Oriented, Multicast',
        ],
      },
      {
        unitNo: 2,
        title: 'Naming, Synchronization, Consistency & Replication',
        topics: [
          'Naming: Names, Identifiers, Addresses, Flat Naming, Structured Naming, Attribute-Based Naming',
          'Synchronization: Clock Sync, Logical Clocks, Mutual Exclusion, Global Positioning, Election Algorithms',
          'Consistency & Replication: Data-Centric Models, Client-Centric Models, Replica Management, Protocols',
        ],
      },
      {
        unitNo: 3,
        title: 'Fault Tolerance & Distributed Object-Based Systems',
        topics: [
          'Fault Tolerance: Process Resilience, Reliable Client-Server & Group Communication, Distributed Commit, Recovery',
          'Distributed Object-Based Systems: CORBA, DCOM, GLOBE - Architecture, Processes, Communication, Naming, Synchronization, Consistency & Replication, Fault Tolerance, Security',
        ],
      },
      {
        unitNo: 4,
        title: 'Distributed File Systems & Web-Based Systems',
        topics: [
          'DFS: Definition, Goals, SUN NFS - Architecture, Implementation, Protocols. CODA File System. Google File System - Architecture',
          'Distributed Web-Based Systems: Web Services, Apache Web Server, Web Server Clusters, HTTP, SOAP, Web Proxy Caching, CDNs, Service-Oriented Architectures, REST',
        ],
      },
      {
        unitNo: 5,
        title: 'Coordination-Based Systems, Emerging Trends & Map-Reduce',
        topics: [
          'Distributed Coordination-Based Systems: Architecture, Naming, Security',
          'Emerging Trends: Grid Computing, Cloud Computing, Virtualization, SOA',
          'Map-Reduce: Example, Scaling, Programming Model, Apache Hadoop, Amazon EMR, MapReduce.net, Pig, Hive',
        ],
      },
    ],
  },
  'U23CS702': {
    code: 'U23CS702',
    units: [
      {
        unitNo: 1,
        title: 'Introduction to Deep Learning',
        topics: [
          'Introduction: Machine Learning vs Deep Learning, Historical Context',
          'Neural Networks Basics: Perceptron, Multi-Layer Perceptron, Activation Functions (Sigmoid, Tanh, ReLU, Leaky ReLU)',
          'Loss Functions, Gradient Descent, Backpropagation Algorithm',
          'Regularization: L1, L2, Dropout, Data Augmentation',
        ],
      },
      {
        unitNo: 2,
        title: 'Convolutional Neural Networks',
        topics: [
          'CNN Architecture: Convolution, Pooling, Fully Connected Layers',
          'Padding, Stride, Filter Sizes, Parameter Sharing',
          'Popular Architectures: LeNet, AlexNet, VGGNet, ResNet, Inception',
          'Transfer Learning, Fine-Tuning, Object Detection (YOLO, R-CNN)',
        ],
      },
      {
        unitNo: 3,
        title: 'Recurrent Neural Networks & Sequence Models',
        topics: [
          'RNN Architecture, Vanishing/Exploding Gradients',
          'LSTM, GRU, Bidirectional RNNs',
          'Sequence-to-Sequence Models, Attention Mechanism',
          'Transformers: Self-Attention, Multi-Head Attention, BERT, GPT',
        ],
      },
      {
        unitNo: 4,
        title: 'Generative Models & Advanced Topics',
        topics: [
          'Autoencoders: Vanilla, Denoising, Variational Autoencoders (VAEs)',
          'Generative Adversarial Networks (GANs): Generator, Discriminator, Training',
          'DCGAN, Conditional GAN, StyleGAN',
          'Diffusion Models: Forward & Reverse Process, DDPM',
        ],
      },
      {
        unitNo: 5,
        title: 'Deep Learning Applications & Deployment',
        topics: [
          'Natural Language Processing: Text Classification, NER, Machine Translation',
          'Computer Vision: Image Classification, Segmentation, Depth Estimation',
          'Model Optimization: Quantization, Pruning, Distillation',
          'Deployment: ONNX, TensorRT, Edge Deployment, MLOps Basics',
        ],
      },
    ],
  },
  'U23CS703': {
    code: 'U23CS703',
    units: [
      {
        unitNo: 1,
        title: 'Web Fundamentals & Modern Architecture',
        topics: [
          'HTTP/HTTPS Protocol, RESTful APIs, Status Codes, Headers',
          'Client-Server Architecture, MVC, MVVM Patterns',
          'SPA vs SSR vs SSG: Trade-offs and Use Cases',
          'Introduction to Web Frameworks (React, Svelte, Vue, Astro)',
        ],
      },
      {
        unitNo: 2,
        title: 'Frontend Development',
        topics: [
          'HTML5 Semantic Elements, Accessibility (ARIA, WCAG)',
          'CSS3: Flexbox, Grid, Custom Properties, Responsive Design',
          'JavaScript ES6+: Promises, Async/Await, Modules, Closures',
          'Component-Based Architecture: Props, State, Lifecycle, Hooks',
        ],
      },
      {
        unitNo: 3,
        title: 'Backend Development & APIs',
        topics: [
          'Node.js: Event Loop, Streams, File System, Process Management',
          'Express.js / Hono: Routing, Middleware, Error Handling',
          'Database Integration: SQL (PostgreSQL) & NoSQL (MongoDB)',
          'Authentication: JWT, OAuth 2.0, Session Management, Cookies',
        ],
      },
      {
        unitNo: 4,
        title: 'Full Stack Integration & DevOps',
        topics: [
          'Environment Variables, Configuration Management',
          'CI/CD: GitHub Actions, Vercel Deployments',
          'Testing: Unit, Integration, E2E (Vitest, Playwright)',
          'Monitoring, Logging, Error Tracking (Sentry, OpenTelemetry)',
        ],
      },
      {
        unitNo: 5,
        title: 'Advanced Topics & Best Practices',
        topics: [
          'Web Security: CORS, CSP, XSS, CSRF, SQL Injection Prevention',
          'Performance: Caching, CDN, Lazy Loading, Bundle Optimization',
          'WebSockets, SSE, Real-Time Communication',
          'Serverless Architecture, Edge Functions, Microservices',
        ],
      },
    ],
  },
  'U23CS704': {
    code: 'U23CS704',
    units: [
      {
        unitNo: 1,
        title: 'Introduction to Cryptography',
        topics: [
          'Security Goals: Confidentiality, Integrity, Availability, Authentication, Non-Repudiation',
          'Classical Cryptography: Caesar, Vigenere, Playfair, Hill Cipher',
          'Modern Symmetric Cryptography: DES, 3DES, AES',
          'Modes of Operation: ECB, CBC, CFB, OFB, CTR',
        ],
      },
      {
        unitNo: 2,
        title: 'Public Key Cryptography & Hash Functions',
        topics: [
          'Number Theory: Primes, GCD, Euler Theorem, Chinese Remainder Theorem',
          'RSA: Key Generation, Encryption, Decryption, Attacks',
          'Diffie-Hellman Key Exchange, ElGamal, ECC',
          'Hash Functions: MD5, SHA-1, SHA-256, SHA-3, Applications',
        ],
      },
      {
        unitNo: 3,
        title: 'Authentication & Digital Signatures',
        topics: [
          'Message Authentication Codes (MAC), HMAC',
          'Digital Signatures: RSA, DSA, ECDSA',
          'Public Key Infrastructure (PKI), X.509 Certificates, CAs',
          'Key Management: Distribution, Storage, Revocation',
        ],
      },
      {
        unitNo: 4,
        title: 'Network Security',
        topics: [
          'Transport Layer Security (TLS/SSL): Handshake, Record Protocol, Cipher Suites',
          'IP Security (IPSec): AH, ESP, IKE, VPNs',
          'Firewalls: Packet Filter, Stateful, Application Layer',
          'Intrusion Detection Systems (IDS/IPS), Honeypots',
        ],
      },
      {
        unitNo: 5,
        title: 'Advanced Topics & Security Protocols',
        topics: [
          'Wireless Security: WEP, WPA, WPA2, WPA3',
          'Email Security: PGP, S/MIME',
          'Blockchain & Cryptocurrency: Bitcoin, Ethereum, Smart Contracts',
          'Quantum Cryptography: QKD, Post-Quantum Cryptography, Challenges',
        ],
      },
    ],
  },
  '---': {
    code: '---',
    units: [
      {
        unitNo: 1,
        title: 'Professional Elective III Topics',
        topics: ['Varies by chosen elective — refer to department syllabus'],
      },
    ],
  },
  'U23CS706': {
    code: 'U23CS706',
    units: [
      {
        unitNo: 1,
        title: 'Introduction to Data Mining',
        topics: [
          'Data Mining: Concepts, Motivation, Applications',
          'Data Preprocessing: Cleaning, Integration, Transformation, Reduction',
          'Data Warehousing: OLAP, Multidimensional Data Models, Star/Snowflake Schema',
          'Similarity and Distance Measures',
        ],
      },
      {
        unitNo: 2,
        title: 'Association Rule Mining',
        topics: [
          'Frequent Itemset Mining: Apriori Algorithm, FP-Growth',
          'Association Rules: Confidence, Support, Lift, Conviction',
          'From Association to Correlation, Pattern Evaluation',
          'Mining Multilevel & Multidimensional Association Rules',
        ],
      },
      {
        unitNo: 3,
        title: 'Classification & Prediction',
        topics: [
          'Decision Trees: ID3, C4.5, CART, Pruning',
          'Bayesian Classification: Naive Bayes, Bayesian Networks',
          'Rule-Based Classification, Nearest-Neighbor (k-NN)',
          'Ensemble Methods: Bagging, Boosting, Random Forest, XGBoost',
        ],
      },
      {
        unitNo: 4,
        title: 'Clustering & Outlier Detection',
        topics: [
          'Partitioning Methods: k-Means, k-Medoids, CLARA',
          'Hierarchical Methods: AGNES, DIANA, BIRCH, CURE',
          'Density-Based Methods: DBSCAN, OPTICS, DENCLUE',
          'Outlier Detection: Statistical, Proximity-Based, Clustering-Based',
        ],
      },
      {
        unitNo: 5,
        title: 'Advanced Data Mining & Applications',
        topics: [
          'Web Mining: Web Content, Structure, Usage Mining',
          'Text Mining: Document Clustering, Topic Modeling (LDA)',
          'Social Network Mining: Community Detection, Influence Analysis',
          'Ethics, Privacy, and Fairness in Data Mining',
        ],
      },
    ],
  },
  'U23CS7L1': {
    code: 'U23CS7L1',
    units: [
      {
        unitNo: 1,
        title: 'Neural Network Basics',
        topics: [
          'Implementation of Perceptron and MLP from scratch',
          'Backpropagation from scratch using NumPy',
          'Experiments with activation functions and loss functions',
        ],
      },
      {
        unitNo: 2,
        title: 'CNN & Computer Vision',
        topics: [
          'CNN implementation using TensorFlow/Keras or PyTorch',
          'Image classification on CIFAR-10 / MNIST',
          'Transfer Learning: Fine-tuning ResNet50 / VGG16',
          'Object detection using YOLO or Faster R-CNN',
        ],
      },
      {
        unitNo: 3,
        title: 'Sequence Models & NLP',
        topics: [
          'RNN/LSTM for text classification or sentiment analysis',
          'Sequence-to-sequence model for machine translation',
          'Transformer implementation: attention mechanism',
          'Fine-tuning BERT/GPT for downstream tasks',
        ],
      },
      {
        unitNo: 4,
        title: 'Generative Models',
        topics: [
          'Autoencoder: Image denoising, dimensionality reduction',
          'Variational Autoencoder (VAE) for image generation',
          'GAN: DCGAN for image generation',
        ],
      },
      {
        unitNo: 5,
        title: 'Final Project / Mini-Project',
        topics: [
          'End-to-end deep learning project (classification/generation/prediction)',
          'Model deployment using ONNX/TensorRT or web API',
          'Performance evaluation and report writing',
        ],
      },
    ],
  },
  'U23CS7L2': {
    code: 'U23CS7L2',
    units: [
      {
        unitNo: 1,
        title: 'HTML & CSS Fundamentals',
        topics: [
          'Semantic HTML5 structure and accessibility',
          'CSS Flexbox and Grid layout exercises',
          'Responsive design with media queries',
        ],
      },
      {
        unitNo: 2,
        title: 'JavaScript & DOM Manipulation',
        topics: [
          'ES6+ features: arrow functions, destructuring, modules',
          'DOM manipulation and event handling',
          'Fetch API and AJAX: consuming REST APIs',
        ],
      },
      {
        unitNo: 3,
        title: 'Frontend Framework',
        topics: [
          'Component-based UI: React or Svelte basics',
          'State management, props, lifecycle/effects',
          'Routing, forms, validation',
        ],
      },
      {
        unitNo: 4,
        title: 'Backend & Database Integration',
        topics: [
          'REST API development with Express.js or Hono',
          'Database CRUD operations with SQLite / PostgreSQL',
          'Authentication: JWT or session-based',
        ],
      },
      {
        unitNo: 5,
        title: 'Full Stack Project',
        topics: [
          'Build a complete full stack application (e.g., blog, e-commerce, dashboard)',
          'Deployment to Vercel / Netlify / Railway',
          'CI/CD pipeline, testing, documentation',
        ],
      },
    ],
  },
  'U23CS7P1': {
    code: 'U23CS7P1',
    units: [
      {
        unitNo: 1,
        title: 'Project Proposal & Planning',
        topics: [
          'Problem identification and literature survey',
          'Project objectives, scope, and methodology',
          'Technology stack selection and feasibility study',
        ],
      },
      {
        unitNo: 2,
        title: 'System Design & Architecture',
        topics: [
          'System architecture diagram and component design',
          'Database schema design',
          'API design and data flow',
        ],
      },
      {
        unitNo: 3,
        title: 'Implementation (Phase 1)',
        topics: [
          'Core module implementation',
          'Database setup and integration',
          'Basic API endpoints and frontend scaffolding',
        ],
      },
      {
        unitNo: 4,
        title: 'Testing & Validation',
        topics: [
          'Unit testing and integration testing',
          'User acceptance testing',
          'Performance and security testing',
        ],
      },
      {
        unitNo: 5,
        title: 'Documentation & Submission',
        topics: [
          'Project report writing (IEEE format)',
          'Presentation preparation and demo',
          'Code documentation and README',
        ],
      },
    ],
  },
};

export function getSyllabus(code: string): SubjectSyllabus | null {
  return syllabus[code] ?? null;
}
