export type ResearchStat = {
  value: string;
  label: string;
  source: string;
  url: string;
};

export type ResearchThrust = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
  image: string;
  whyItMatters: string;
  stats: ResearchStat[];
  mission: string;
  researchQuestions: string[];
  methods: string[];
  applicationAreas: string[];
  intendedOutputs: string[];
  collaboration: string;
  relatedProjectSlugs: string[];
};

export const thrusts: ResearchThrust[] = [
  {
    slug: "machine-learning",
    title: "Machine Learning | Autonomous & Predictive Intelligence",
    shortTitle: "Machine Learning",
    description:
      "We design deep learning architectures that learn and adapt in real-time. Our focus is on perception under uncertainty and human-AI alignment to build the \"predictive brains\" of future systems.",
    tags: ["AI", "Deep Learning", "Autonomy"],
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1800&q=80",
    whyItMatters:
      "Most real-world failures in automated systems trace back to a machine misreading an uncertain situation, not a lack of raw computing power. That is why this thrust centers on perception under uncertainty: models that know what they do not know, and stay aligned with the humans relying on them.",
    mission:
      "To develop efficient, explainable, and dependable learning systems that can support decisions in uncertain, resource-constrained, and safety-sensitive environments.",
    researchQuestions: [
      "How can models remain accurate when lighting, weather, devices, locations, and populations change?",
      "How can an AI system communicate the evidence, uncertainty, and limitations behind a prediction?",
      "How can capable computer-vision and predictive models run on mobile and edge devices with limited compute?",
      "How should people remain meaningfully involved when automated predictions influence real decisions?",
    ],
    methods: [
      "Computer vision and deep learning",
      "Explainable AI and visual attribution",
      "Uncertainty estimation and model calibration",
      "Transfer learning and domain adaptation",
      "Edge-model optimization and efficient architectures",
      "Reproducible evaluation, error analysis, and human review",
    ],
    applicationAreas: [
      "Food quality and postharvest monitoring",
      "Agricultural intelligence",
      "Autonomous and assistive perception",
      "Predictive maintenance and infrastructure monitoring",
      "Climate-resilient decision support",
    ],
    intendedOutputs: [
      "Validated prediction and classification models",
      "Explainability and model-audit reports",
      "Reproducible experiments and technical publications",
      "Mobile-ready or edge-ready inference components",
      "Reference implementations that software teams can deploy",
    ],
    collaboration:
      "We welcome domain experts, research groups, and deployment partners who can contribute real problems, carefully documented data, evaluation environments, or expertise in responsible AI.",
    relatedProjectSlugs: ["bitter-gourd-freshness-detection", "freshlab-tomato", "freshlab-okro"],
    stats: [
      {
        value: "94%",
        label: "of vehicle crashes cite human error as the critical reason, underscoring the case for safer predictive and autonomous systems",
        source: "NHTSA National Motor Vehicle Crash Causation Survey",
        url: "https://cyberlaw.stanford.edu/blog/2013/12/human-error-cause-vehicle-crashes/",
      },
      {
        value: "$15.7T",
        label: "the projected contribution of AI to the global economy by 2030",
        source: "PwC, Sizing the Prize",
        url: "https://www.ciodive.com/news/whats-the-global-value-of-ai-157-trillion-by-2030-pwc-says/446552/",
      },
    ],
  },
  {
    slug: "software-systems",
    title: "Software Engineering | Immersive Engineering & Applications",
    shortTitle: "Software Engineering",
    description:
      "We transform research into functional tools. From high-fidelity Digital Twins to immersive VR/AR simulations, we build groundbreaking applications to solve urban and rural challenges.",
    tags: ["Digital Twins", "VR/AR", "Systems Design"],
    image: "https://images.unsplash.com/photo-1554474051-0256b98c36f8?auto=format&fit=crop&w=1800&q=80",
    whyItMatters:
      "Research that stays in a paper never reaches the person who needs it. This thrust is the engineering engine that turns models and datasets into software people can actually touch: mobile apps, dashboards, and digital twins that mirror real infrastructure in real time.",
    mission:
      "To translate research evidence, models, and data into reliable software systems that are usable, maintainable, secure, and ready for real operating environments.",
    researchQuestions: [
      "How do we move a promising research prototype into a dependable product without losing scientific integrity?",
      "How can digital twins keep physical assets and their virtual representations synchronized and useful?",
      "What architectures work best when connectivity, hardware, and technical support are limited?",
      "How can interfaces make complex analytical and AI outputs understandable to the people acting on them?",
    ],
    methods: [
      "Human-centered product discovery and interface design",
      "Web, mobile, API, and cloud-native engineering",
      "Digital-twin architecture and real-time data integration",
      "Rapid prototyping and iterative usability evaluation",
      "Automated testing, observability, and secure delivery",
      "Performance, accessibility, and offline-first engineering",
    ],
    applicationAreas: [
      "Research platforms and public data portals",
      "Digital twins for infrastructure and physical systems",
      "Mobile tools for field and agricultural workflows",
      "Decision-support dashboards",
      "Immersive training and simulation",
    ],
    intendedOutputs: [
      "Production-ready web and mobile applications",
      "Documented APIs and reusable software components",
      "Digital-twin and simulation prototypes",
      "Accessible interfaces for research and operational users",
      "Deployment, testing, and maintenance documentation",
    ],
    collaboration:
      "We work with researchers, communities, organisations, and technical teams that need to turn a validated idea or dataset into a dependable application, platform, or digital-twin experience.",
    relatedProjectSlugs: ["bitter-gourd-freshness-detection", "freshlab-tomato", "freshlab-okro"],
    stats: [
      {
        value: "$572B",
        label: "the projected size of the global digital twin market by 2035, up from roughly $38B today",
        source: "Precedence Research",
        url: "https://www.precedenceresearch.com/digital-twin-market",
      },
      {
        value: "30-40%",
        label: "the compound annual growth rate forecast across major digital twin market analyses",
        source: "Fortune Business Insights",
        url: "https://www.fortunebusinessinsights.com/digital-twin-market-106246",
      },
    ],
  },
  {
    slug: "data-analytics",
    title: "Data Analytics | Decisional Intelligence & Visualization",
    shortTitle: "Data Analytics",
    description:
      "Turning complex data into actionable foresight. We develop advanced dashboards and analytical models that help industries navigate climate change and energy transitions.",
    tags: ["Analytics", "Dashboards", "Foresight"],
    image: "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?auto=format&fit=crop&w=1800&q=80",
    whyItMatters:
      "Data that is not translated into a decision is just noise. This thrust builds the dashboards and analytical models that turn raw datasets into foresight, the gap between having information and actually using it.",
    mission:
      "To turn complex research and operational data into transparent analysis, decision-ready evidence, and visual stories that help people act with greater confidence.",
    researchQuestions: [
      "Which measurements and indicators best explain the decision or outcome that matters?",
      "How can longitudinal, spatial, and operational data reveal change, risk, and emerging patterns?",
      "How should uncertainty, missingness, and data limitations be communicated in dashboards and reports?",
      "What analytical products help different audiences move from observation to responsible action?",
    ],
    methods: [
      "Exploratory data analysis and statistical modelling",
      "Longitudinal and time-series analysis",
      "KPI design and decision-focused measurement",
      "Interactive dashboard and data-product development",
      "Geospatial and comparative analysis",
      "Data storytelling, validation, and reproducible reporting",
    ],
    applicationAreas: [
      "Agriculture and postharvest quality",
      "Climate adaptation and environmental monitoring",
      "Energy and infrastructure transitions",
      "Programme and operational performance",
      "Research communication and public-interest evidence",
    ],
    intendedOutputs: [
      "Exploratory and statistical analysis reports",
      "Interactive dashboards and decision-support tools",
      "Documented indicators, metrics, and data dictionaries",
      "Reproducible notebooks and analytical pipelines",
      "Visual briefs for technical and non-technical audiences",
    ],
    collaboration:
      "We welcome partners with difficult datasets, unanswered operational questions, or a need to translate evidence into a dashboard, analytical report, monitoring framework, or decision-support product.",
    relatedProjectSlugs: ["freshlab-tomato", "freshlab-okro"],
    stats: [
      {
        value: "23x",
        label: "more likely to acquire customers when an organization is data-driven",
        source: "McKinsey Global Institute",
        url: "https://www.keboola.com/blog/5-stats-that-show-how-data-driven-organizations-outperform-their-competition",
      },
      {
        value: "19x",
        label: "more likely to be profitable for data-driven organizations versus their peers",
        source: "McKinsey Global Institute",
        url: "https://www.keboola.com/blog/5-stats-that-show-how-data-driven-organizations-outperform-their-competition",
      },
    ],
  },
  {
    slug: "data-operations",
    title: "Data Operations (Data Ops) | Novel Curation & Field Intelligence",
    shortTitle: "Data Operations",
    description:
      "Solving problems with \"Ground Truth.\" Our global field teams capture and curate unique, high-quality datasets missing from traditional archives, ensuring our AI is inclusive and unbiased.",
    tags: ["DataOps", "Ground Truth", "Field Curation"],
    image: "https://images.unsplash.com/photo-1504224357642-c87eacea1da4?auto=format&fit=crop&w=1800&q=80",
    whyItMatters:
      "Global AI is trained overwhelmingly on data from a narrow slice of the world. That gap is not an abstraction, it shows up as models that fail on African crops, African faces, and African languages. This thrust exists to close it, one properly documented, field-verified dataset at a time.",
    mission:
      "To produce trustworthy, inclusive, and reusable ground-truth datasets through rigorous field collection, documentation, annotation, quality control, and responsible release.",
    researchQuestions: [
      "What important African conditions, communities, crops, and operating environments are missing from existing datasets?",
      "How can field protocols preserve consistency while still capturing real-world variation?",
      "Which annotation and quality-assurance processes make a dataset reliable enough for research and model development?",
      "How can data be shared openly while respecting consent, privacy, provenance, licensing, and community interests?",
    ],
    methods: [
      "Field protocol and sampling-strategy design",
      "Longitudinal image and sensor-data collection",
      "Annotation guideline development and reviewer calibration",
      "Data validation, versioning, lineage, and quality assurance",
      "Metadata, data-dictionary, and datasheet documentation",
      "Ethical review, licensing, archiving, and open-data release",
    ],
    applicationAreas: [
      "African agricultural and food-quality datasets",
      "Postharvest monitoring and spoilage research",
      "Underrepresented environmental conditions",
      "Computer-vision benchmarking",
      "Responsible and inclusive AI development",
    ],
    intendedOutputs: [
      "Versioned, citable open research datasets",
      "Collection, annotation, and quality-control protocols",
      "Structured metadata, data dictionaries, and dataset cards",
      "Baseline analysis and reproducible sample code",
      "Persistent identifiers, licences, and archival records",
    ],
    collaboration:
      "We collaborate with field organisations, laboratories, universities, producers, and domain specialists who can help define important data gaps, support responsible collection, or validate ground-truth labels.",
    relatedProjectSlugs: ["freshlab-tomato", "freshlab-okro", "bitter-gourd-freshness-detection"],
    stats: [
      {
        value: "98%",
        label: "of African languages remain unsupported by large language models, a direct measure of the ground-truth data gap",
        source: "Analysis of African AI data representation",
        url: "https://muwado.com/the-impact-of-african-linguistic-cultural-and-socioeconomic-data-under-representation-in-global-ai-training-datasets/",
      },
      {
        value: "13.3%",
        label: "of food produced worldwide is lost after harvest, before it ever reaches retail, valued at roughly $400B a year",
        source: "FAO Sustainable Development Goals Data Portal",
        url: "https://www.fao.org/sustainable-development-goals-data-portal/data/indicators/1231-global-food-losses/en",
      },
    ],
  },
];
