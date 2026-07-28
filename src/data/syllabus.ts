export interface Unit {
  unitNo: number;
  title: string;
  topics: string[];
}

export interface SubjectSyllabus {
  code: string;
  units: Unit[];
  experiments?: string[];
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
        title: 'Introduction',
        topics: [
          'What is deep learning? Artificial intelligence, Machine learning, and Deep learning',
          'Artificial intelligence',
          'Machine learning',
          'Learning representations from data',
          'The "deep" in deep learning',
          'Understanding how deep learning works, in three figures',
          'What deep learning has achieved so far',
          'The promise of AI',
        ],
      },
      {
        unitNo: 2,
        title: 'Neural Network',
        topics: [
          'Getting started with neural networks',
          'Anatomy of a neural network',
          'Layers: the building blocks of deep learning',
          'Models: networks of layers',
          'Loss functions and optimizers: keys to configuring the learning process',
          'The Neural Network-Building Intelligent Machines',
          'The Limits of Traditional Computer Programs',
          'The Mechanics of Machine Learning',
          'The Neuron',
          'Expressing Linear Perceptrons as Neurons',
          'Feed-Forward Neural Networks',
          'Linear Neurons and Their Limitations',
          'Sigmoid, Tanh',
        ],
      },
      {
        unitNo: 3,
        title: 'Training Feed-Forward Neural Networks',
        topics: [
          'The Fast-Food Problem',
          'Gradient Descent',
          'The Delta Rule and Learning Rates',
          'Gradient Descent with Sigmoidal Neurons',
          'The Back propagation Algorithm',
          'Stochastic and Minibatch Gradient Descent',
          'Test Sets, Validation Sets, and Overfitting',
          'Preventing Overfitting in Deep Neural Networks',
        ],
      },
      {
        unitNo: 4,
        title: 'Introduction to Major Architectures of Deep Networks',
        topics: [
          'Unsupervised Pretrained Networks (UPNs)',
          'Convolutional Neural Networks (CNNs)',
          'Recurrent Neural Networks',
          'Recursive Neural Networks',
        ],
      },
      {
        unitNo: 5,
        title: 'Convolutional Neural Networks',
        topics: [
          'Neurons in Human Vision',
          'The Shortcomings of Feature Selection',
          'Vanilla Deep Neural Networks Don\'t Scale',
          'Filters and Feature Maps',
          'Full Description of the Convolutional Layer',
          'Max Pooling',
          'Full Architectural Description of Convolution Networks',
          'Closing the Loop on MNIST with Convolutional Networks',
          'Accelerating Training with Batch Normalization',
        ],
      },
    ],
  },
  'U23CS703': {
    code: 'U23CS703',
    units: [
      {
        unitNo: 1,
        title: 'HTML & CSS',
        topics: [
          'HTML: Introduction, Versions, Basic Structure, Basic Tags, Types of Tags, Semantic HTML',
          'Lists, Tables, Images, Forms, Buttons, Moving Images',
          'CSS: Introduction, Versions, Simple Specification, Types of Style Sheets, Style Classes',
          'Font, Background, Text Properties, Box Model, Position Properties',
          'Layouts: Flexbox, Grid, Media Query for Responsive Design',
          'Introduction to Tailwind CSS and Shadcn',
        ],
      },
      {
        unitNo: 2,
        title: 'JavaScript',
        topics: [
          'Introduction, Variables, Operators, Control Structures, Looping Structures',
          'Predefined Keywords, Arrays, Predefined Functions, Arrays and Functions',
          'Mathematical Functions, String Functions, Expressions',
          'Pattern Matching using RegEXP Class, String Class, Exception Handling',
          'Date Object, Form Validation, DOM Manipulation',
          'Classes and Objects, Introduction to JSON',
        ],
      },
      {
        unitNo: 3,
        title: 'React.js',
        topics: [
          'Introduction to React, NPM, NPX, Installing React Library',
          'Simple React Structure, The Virtual DOM',
          'State, Props, Components and Types, Lifecycle, Data and Data Flow',
          'Stateful and Stateless Components, Events, Router',
          'Form Validations, Hooks and its Types, Single Page Application',
        ],
      },
      {
        unitNo: 4,
        title: 'Node.js & Express.js',
        topics: [
          'Node.js: Features and Drawbacks, Environment Setup, Program Architecture',
          'Node.js Web Server, Global Objects, Error Handling, Event Loop, File System',
          'Database Connection using MongoDB',
          'Express.js: API Methods (GET, POST, PUT, DELETE), Request and Response Objects',
          'URL and Query Parameters, Routing, Templates, Middleware, MVC Pattern',
        ],
      },
      {
        unitNo: 5,
        title: 'MongoDB & REST API',
        topics: [
          'Overview of Different Types of Databases, MongoDB',
          'Configuring Server and Client, MongoDB Compass, Creating Database',
          'MongoDB Commands, CRUD Operations',
          'REST API: Introduction, REST Architecture, GraphQL',
        ],
      },
    ],
  },
  'U23CS704': {
    code: 'U23CS704',
    units: [
      {
        unitNo: 1,
        title: 'Security Concepts & Classical Cryptography',
        topics: [
          'Introduction, The need for security, Security approaches',
          'Principles of security, Types of Security attacks',
          'Security services, Security Mechanisms, A model for Network Security',
          'Cryptography Concepts: Plain text and cipher text',
          'Substitution techniques, Transposition techniques',
          'Encryption and decryption, Symmetric and asymmetric key cryptography',
        ],
      },
      {
        unitNo: 2,
        title: 'Symmetric & Asymmetric Key Ciphers',
        topics: [
          'Block Cipher principles, DES, AES, Blowfish, RC5, IDEA',
          'Block cipher operation, Stream ciphers, RC4',
          'Asymmetric key Cryptosystems: Principles',
          'RSA algorithm, Diffie-Hellman Key Exchange',
        ],
      },
      {
        unitNo: 3,
        title: 'Hash Functions, Authentication & Key Management',
        topics: [
          'Message Authentication, Secure Hash Algorithm (SHA-512)',
          'Message authentication codes: HMAC, CMAC',
          'Digital signatures',
          'Symmetric Key Distribution Using Symmetric & Asymmetric Encryption',
          'Distribution of Public Keys, Kerberos, X.509 Authentication Service',
        ],
      },
      {
        unitNo: 4,
        title: 'Transport & Wireless Security',
        topics: [
          'Web security considerations, SSL/TLS, HTTPS, Secure Shell (SSH)',
          'Wireless Security, Mobile Device Security',
          'IEEE 802.11 Wireless LAN, IEEE 802.11i Wireless LAN Security',
        ],
      },
      {
        unitNo: 5,
        title: 'Email & IP Security',
        topics: [
          'E-Mail Security: Pretty Good Privacy (PGP), S/MIME',
          'IP Security overview, IP Security architecture',
          'Authentication Header, Encapsulating Security Payload',
          'Combining security associations',
        ],
      },
    ],
  },
  'U23EC703': {
    code: 'U23EC703',
    units: [
      {
        unitNo: 1,
        title: 'Internet of Things Topics',
        topics: ['Varies by chosen elective — refer to department syllabus'],
      },
    ],
  },
  'U23CS706': {
    code: 'U23CS706',
    units: [
      {
        unitNo: 1,
        title: 'Introduction & Data Exploration',
        topics: [
          'Introduction: What is Data Mining, What kinds of data can be mined',
          'What kinds of patterns can be mined, Which technologies are used',
          'Which kinds of applications are targeted, Major issues in Data Mining',
          'Getting to know your data: Data objects and attribute types',
          'Basic statistical descriptions of data, Data visualization',
          'Measuring data similarity and dissimilarity',
        ],
      },
      {
        unitNo: 2,
        title: 'Frequent Patterns & Associations',
        topics: [
          'Basic concepts and methods of frequent pattern mining',
          'Frequent Itemset Mining Methods',
          'Pattern evaluation methods',
        ],
      },
      {
        unitNo: 3,
        title: 'Classification',
        topics: [
          'Basic concepts, Decision tree induction',
          'Bayes classification methods, Advance methods',
          'Bayesian Belief Network',
          'Classification by back propagation',
          'Support vector machine',
        ],
      },
      {
        unitNo: 4,
        title: 'Cluster Analysis',
        topics: [
          'Concepts and Methods of Cluster Analysis',
          'Partitioning Methods',
          'Hierarchical Methods',
          'Density-Based Methods, Grid-Based Methods',
          'Evaluation of clustering',
        ],
      },
      {
        unitNo: 5,
        title: 'Data Mining Trends & Research Frontiers',
        topics: [
          'Mining Complex Data Types',
          'Other Methodologies of Data Mining',
          'Data Mining Applications',
          'Data Mining and Society',
          'Data Mining trends',
        ],
      },
    ],
  },
  'U23CS7L1': {
    code: 'U23CS7L1',
    units: [],
    experiments: [
      'Create tensors of various dimensions and perform basic tensor operations (addition, subtraction, multiplication, division, matrix multiplication, reshaping, transposition) using TensorFlow',
      'Design and implement a single unit perceptron from scratch using TensorFlow for binary classification of the Iris dataset without using predefined models',
      'Design, train and test a Multi-Layer Perceptron (MLP) on tabular data and compare different activation functions and optimizers using TensorFlow/Keras',
      'Design and implement an MLP to classify Fashion-MNIST images using TensorFlow/Keras and evaluate classification accuracy',
      'Design and implement a CNN model to classify multi-category JPG images using TensorFlow/Keras and evaluate accuracy with prediction on new images',
      'Design and implement CNN models on the MNIST dataset to demonstrate overfitting, underfitting, and how regularization techniques (BatchNormalization, Dropout, data augmentation) fix overfitting',
      'Implement and compare classic CNN architectures — LeNet-5, AlexNet, and VGG — for multi-class image classification on the MNIST dataset using TensorFlow/Keras',
      'Design and implement a Simple RNN model for binary sentiment classification on the IMDB movie review dataset using TensorFlow/Keras',
      'Design and implement an LSTM model for binary sentiment classification on the IMDB movie review dataset using TensorFlow/Keras',
      'Design and implement a GRU model for binary sentiment classification on the IMDB movie review dataset using TensorFlow/Keras',
      'Design and implement a denoising autoencoder using convolutional layers on the MNIST dataset to remove Gaussian noise from handwritten digit images',
      'Design and implement a Generative Adversarial Network (GAN) to generate handwritten digit images on the MNIST dataset using TensorFlow/Keras',
    ],
  },
  'U23CS7L2': {
    code: 'U23CS7L2',
    units: [],
    experiments: [
      'HTML: Building a Personal Portfolio Page with HTML using necessary tags — image, form, table for skills and ratings',
      'CSS: Styling the Portfolio with CSS — Box Model, Flexbox & Project Gallery using Grid; responsive with media queries',
      'JavaScript basics — explore operators, control flow, arrays, functions and string manipulation',
      'Bring the portfolio to life: dynamically add/remove project cards, change themes, respond to user events',
      'Validate the Contact form from Exp 01 using regex patterns; implement try-catch exception handling',
      'Fetch API: Get live data (e.g. GitHub user stats) and render it on the portfolio using async/await',
      'React.js: Re-build the portfolio as a React app with functional components, props, useState, and useEffect',
      'Node.js: Install Node.js, understand the event loop, create a basic HTTP server, use core modules',
      'Express.js: Build a RESTful API that serves portfolio data (projects, messages) and handles Contact-form submissions',
      'MongoDB & Mongoose: Connect the Express API to MongoDB Atlas; perform full CRUD on Projects and Contact collections',
      'Full-Stack Integration: Integrate React + Express + MongoDB into a single deployable MERN application',
      'Deployment: Deploy the full MERN portfolio application to the cloud so it is publicly accessible',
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
