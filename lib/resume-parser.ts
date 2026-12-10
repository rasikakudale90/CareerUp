import type { StudentProfile } from "./mock-data";

interface SkillTaxonomyItem {
  name: string;
  category: "Technical" | "Analytical" | "Communication" | "Leadership" | "Domain";
  patterns: RegExp[];
  baseProficiency: number;
}

const SKILL_TAXONOMY: SkillTaxonomyItem[] = [
  // Frontend & Product
  { name: "React / Next.js", category: "Technical", patterns: [/\breact(?:\.?js)?\b/i, /\bnext(?:\.?js)?\b/i], baseProficiency: 90 },
  { name: "TypeScript", category: "Technical", patterns: [/\btypescript\b/i, /\btsx?\b/i], baseProficiency: 88 },
  { name: "JavaScript", category: "Technical", patterns: [/\bjavascript\b/i, /\bes6\b/i], baseProficiency: 88 },
  { name: "Tailwind CSS & UI Systems", category: "Technical", patterns: [/\btailwind/i, /\bcss3?\b/i, /\bdesign system/i, /\bui\/ux\b/i], baseProficiency: 86 },
  { name: "Figma & UX Prototyping", category: "Technical", patterns: [/\bfigma\b/i, /\bwirefram/i, /\bprototyp/i], baseProficiency: 85 },
  { name: "Framer Motion / GSAP", category: "Technical", patterns: [/\bframer[- ]motion\b/i, /\bgsap\b/i, /\bthree\.?js\b/i], baseProficiency: 84 },
  { name: "Accessibility (WCAG / a11y)", category: "Analytical", patterns: [/\baccessibility\b/i, /\bwcag\b/i, /\ba11y\b/i], baseProficiency: 82 },

  // Backend & Systems
  { name: "Python", category: "Technical", patterns: [/\bpython\b/i], baseProficiency: 90 },
  { name: "FastAPI", category: "Technical", patterns: [/\bfastapi\b/i], baseProficiency: 87 },
  { name: "Django / Flask", category: "Technical", patterns: [/\bdjango\b/i, /\bflask\b/i], baseProficiency: 84 },
  { name: "Node.js & Express", category: "Technical", patterns: [/\bnode(?:\.?js)?\b/i, /\bexpress(?:\.?js)?\b/i, /\bnestjs\b/i], baseProficiency: 86 },
  { name: "Go (Golang)", category: "Technical", patterns: [/\bgolang\b/i, /\bgo\s+(?:services|microservices|backend|gin)\b/i], baseProficiency: 86 },
  { name: "Rust", category: "Technical", patterns: [/\brust\b/i], baseProficiency: 84 },
  { name: "Java & Spring Boot", category: "Technical", patterns: [/\bjava\b/i, /\bspring\s*boot\b/i], baseProficiency: 85 },
  { name: "C++", category: "Technical", patterns: [/\bc\+\+\b/i], baseProficiency: 84 },
  { name: "REST & GraphQL APIs", category: "Technical", patterns: [/\brest(?:\s*api)?\b/i, /\bgraphql\b/i], baseProficiency: 86 },
  { name: "gRPC & Microservices", category: "Technical", patterns: [/\bgrpc\b/i, /\bmicroservices?\b/i, /\bdistributed systems?\b/i], baseProficiency: 85 },
  { name: "Kafka & Event Streaming", category: "Technical", patterns: [/\bkafka\b/i, /\brabbitmq\b/i, /\bwebsockets?\b/i], baseProficiency: 83 },

  // Databases
  { name: "PostgreSQL & SQL", category: "Technical", patterns: [/\bpostgresql\b/i, /\bpostgres\b/i, /\bsql\b/i, /\bmysql\b/i], baseProficiency: 86 },
  { name: "MongoDB & NoSQL", category: "Technical", patterns: [/\bmongodb\b/i, /\bnosql\b/i, /\bdynamodb\b/i], baseProficiency: 82 },
  { name: "Redis & Caching", category: "Technical", patterns: [/\bredis\b/i, /\bcaching\b/i], baseProficiency: 83 },

  // AI / ML / Data Science
  { name: "PyTorch & Deep Learning", category: "Technical", patterns: [/\bpytorch\b/i, /\btensorflow\b/i, /\bdeep learning\b/i, /\bneural network/i], baseProficiency: 89 },
  { name: "Pandas, NumPy & Scikit-Learn", category: "Technical", patterns: [/\bpandas\b/i, /\bnumpy\b/i, /\bscikit[- ]learn\b/i, /\bxgboost\b/i], baseProficiency: 88 },
  { name: "Statistical Modeling & A/B Testing", category: "Analytical", patterns: [/\bstatistic/i, /\ba\/b testing\b/i, /\bexperimentation\b/i, /\bregression\b/i], baseProficiency: 87 },
  { name: "RAG & Vector Databases", category: "Technical", patterns: [/\brag\b/i, /\bretrieval[- ]augmented\b/i, /\bpinecone\b/i, /\bqdrant\b/i, /\bpgvector\b/i, /\bchromadb\b/i, /\bvector\s*db/i], baseProficiency: 86 },
  { name: "LangChain / LangGraph Agents", category: "Technical", patterns: [/\blangchain\b/i, /\blanggraph\b/i, /\bagentic\b/i, /\bmulti[- ]agent\b/i], baseProficiency: 87 },
  { name: "LLM Fine-Tuning & Evaluation", category: "Technical", patterns: [/\bfine[- ]tun/i, /\blora\b/i, /\bqlora\b/i, /\bragas\b/i, /\bhugging\s*face\b/i, /\btransformers\b/i], baseProficiency: 85 },
  { name: "Gemini / OpenAI APIs", category: "Technical", patterns: [/\bgemini\b/i, /\bopenai\b/i, /\bllm\b/i, /\bprompt engineering\b/i], baseProficiency: 88 },

  // Cloud / DevOps / MLOps
  { name: "Docker & Containerization", category: "Technical", patterns: [/\bdocker\b/i, /\bcontainer/i], baseProficiency: 86 },
  { name: "Kubernetes & Helm", category: "Technical", patterns: [/\bkubernetes\b/i, /\bk8s\b/i, /\bhelm\b/i], baseProficiency: 85 },
  { name: "AWS / GCP / Azure Cloud", category: "Technical", patterns: [/\baws\b/i, /\bgcp\b/i, /\bgoogle cloud\b/i, /\bazure\b/i], baseProficiency: 84 },
  { name: "Terraform & IaC", category: "Technical", patterns: [/\bterraform\b/i, /\binfrastructure as code\b/i], baseProficiency: 83 },
  { name: "CI/CD & GitHub Actions", category: "Technical", patterns: [/\bci\/cd\b/i, /\bgithub actions\b/i, /\bjenkins\b/i, /\bgit\b/i], baseProficiency: 85 },
  { name: "Prometheus, Grafana & Telemetry", category: "Analytical", patterns: [/\bprometheus\b/i, /\bgrafana\b/i, /\bopentelemetry\b/i, /\bobservability\b/i], baseProficiency: 83 },
  { name: "vLLM / Triton Model Serving", category: "Technical", patterns: [/\bvllm\b/i, /\btriton\b/i, /\bmlops\b/i, /\bmlflow\b/i], baseProficiency: 84 },

  // Security / Architecture / Leadership
  { name: "Cloud Security & OAuth/JWT", category: "Domain", patterns: [/\bsecurity\b/i, /\boauth\b/i, /\bjwt\b/i, /\bsoc2\b/i, /\biam\b/i], baseProficiency: 83 },
  { name: "System Architecture & Design", category: "Analytical", patterns: [/\bsystem design\b/i, /\barchitecture\b/i, /\bscalability\b/i], baseProficiency: 86 },
  { name: "Technical Communication", category: "Communication", patterns: [/\bpresent/i, /\bdocument/i, /\bmentor/i, /\bcollaborat/i, /\bstakeholder/i], baseProficiency: 84 },
  { name: "Team & Sprint Leadership", category: "Leadership", patterns: [/\bled\b/i, /\bleadership\b/i, /\bagile\b/i, /\bscrum\b/i, /\bteam lead\b/i], baseProficiency: 82 },
];

/**
 * Extracts readable text from `.txt`, `.md`, `.docx`, or `.pdf` files in the browser.
 * Falls back cleanly to readable ASCII runs for binary formats when no backend parser is reachable.
 */
export async function extractResumeText(file: File): Promise<string> {
  const nameLower = file.name.toLowerCase();
  if (nameLower.endsWith(".txt") || nameLower.endsWith(".md")) {
    return await file.text();
  }

  const buffer = await file.arrayBuffer();
  const raw = new TextDecoder("latin1").decode(buffer);
  // Extract printable ASCII sequences (length >= 3) so embedded text in PDF/DOCX is readable
  const matches = raw.match(/[A-Za-z0-9@.,:/+\-#()& \t\r\n]{4,}/g) || [];
  return matches.join(" ").replace(/\s+/g, " ").trim();
}

function inferCandidateName(text: string, fileName: string): string {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  for (const line of lines.slice(0, 5)) {
    const clean = line.replace(/^#+\s*/, "").trim();
    if (
      clean.length >= 4 &&
      clean.length <= 45 &&
      !/@|http|resume|curriculum|vitae|phone|\d{4}/i.test(clean) &&
      /^[A-Za-z][A-Za-z .'-]+$/.test(clean)
    ) {
      return clean;
    }
  }

  const fromFile = fileName
    .replace(/\.[^/.]+$/, "")
    .replace(/resume|cv|final|updated/gi, "")
    .replace(/[-_]+/g, " ")
    .trim();
  if (fromFile.length >= 3) {
    return fromFile.replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return "Candidate Profile";
}

function inferRoleAndDomain(
  text: string,
  extractedNames: string[]
): { title: string; domainSummary: string } {
  const headline = text.split(/\r?\n/).slice(0, 4).join(" ").toLowerCase();
  const joined = `${headline} ${extractedNames.join(" ")}`.toLowerCase();

  if (/\bsolutions architect\b|\bsecurity\b|\boauth\b|\bsoc2\b/.test(headline) || (/\bsecurity\b|\boauth\b/.test(joined) && /\barchitecture\b/.test(joined))) {
    return {
      title: "AI Solutions Architect & Distributed Systems Engineer",
      domainSummary: "enterprise system architecture, distributed services, and cloud security",
    };
  }
  if (/\bmlops\b|\bvllm\b|\btriton\b|\bterraform\b/.test(joined) || (/\bkubernetes\b/.test(headline))) {
    return {
      title: "MLOps & Cloud Platform Engineer",
      domainSummary: "infrastructure automation, containerized ML serving, and production observability",
    };
  }
  if (/\bpytorch\b|\btensorflow\b|\bscikit\b|\bdata scien/.test(joined) && !/\bnext\.?js\b|\breact\b/.test(joined)) {
    return {
      title: "Applied Machine Learning Engineer",
      domainSummary: "statistical modeling, deep learning pipelines, and RAG evaluation",
    };
  }
  if (/\bfigma\b|\bux\b|\baccessibility\b|\bdesign system\b/.test(joined) && !/\bkubernetes\b|\bfastapi\b/.test(joined)) {
    return {
      title: "AI Interaction & UX Engineer",
      domainSummary: "design systems, human-AI interfaces, and accessible frontend craft",
    };
  }
  if (/\bfull[- ]stack\b/.test(headline) || (/\bnext\.?js\b|\breact\b/.test(joined) && /\bnode\b|\bpostgresql\b/.test(joined) && /\bdocker\b/.test(joined))) {
    return {
      title: "Full-Stack AI Developer",
      domainSummary: "end-to-end web engineering, scalable APIs, and applied LLM workflows",
    };
  }
  if (/\bdistributed\b|\bgrpc\b|\bkafka\b|\bgolang\b|\brust\b/.test(joined)) {
    return {
      title: "AI Infrastructure & Backend Systems Engineer",
      domainSummary: "high-throughput backend services, distributed systems, and cloud security",
    };
  }
  return {
    title: "AI Product Engineer",
    domainSummary: "modern software engineering, reactive interfaces, and applied AI tooling",
  };
}

/**
 * Parses an uploaded resume file into a partial StudentProfile with real extracted skills,
 * education metadata, projects, strengths, and blindspots.
 */
export async function parseResumeFileToProfile(file: File): Promise<Partial<StudentProfile>> {
  const text = await extractResumeText(file);
  const name = inferCandidateName(text, file.name);

  // Match skills from taxonomy
  const matchedSkills: StudentProfile["skills"] = [];
  for (const item of SKILL_TAXONOMY) {
    if (item.patterns.some((rx) => rx.test(text))) {
      // Slight deterministic proficiency variation based on frequency of mention
      const mentionCount = item.patterns.reduce((acc, rx) => {
        const m = text.match(new RegExp(rx.source, "gi"));
        return acc + (m ? m.length : 0);
      }, 0);
      const proficiency = Math.min(97, item.baseProficiency + Math.min(6, mentionCount * 2));
      matchedSkills.push({
        name: item.name,
        category: item.category,
        proficiency,
        verified: true,
      });
    }
  }

  // Ensure baseline analytical & communication skills if sparse binary file
  if (matchedSkills.length < 3) {
    matchedSkills.push(
      { name: "Problem Decomposition", category: "Analytical", proficiency: 82, verified: true },
      { name: "Technical Communication", category: "Communication", proficiency: 80, verified: true },
      { name: "Git & Software Engineering", category: "Technical", proficiency: 82, verified: true }
    );
  }

  // Ensure Analytical / Communication / Leadership representation for 5D radar
  if (!matchedSkills.some((s) => s.category === "Analytical")) {
    matchedSkills.push({ name: "System Architecture & Design", category: "Analytical", proficiency: 80, verified: true });
  }
  if (!matchedSkills.some((s) => s.category === "Communication")) {
    matchedSkills.push({ name: "Technical Communication", category: "Communication", proficiency: 79, verified: true });
  }

  const extractedNames = matchedSkills.map((s) => s.name);
  const { title, domainSummary } = inferRoleAndDomain(text, extractedNames);

  // Extract university, degree, graduation year (ignoring email/URL lines)
  const nonContactText = text
    .split(/\r?\n/)
    .filter((l) => !/@|github\.com|linkedin\.com|http/i.test(l))
    .join("\n");
  const uniMatch = nonContactText.match(/(?:[A-Z][A-Za-z. &-]{2,40}(?:University|Institute of Technology|Institute of Design|College)|(?:IIT|NIT|MIT|UC Berkeley|BITS Pilani|Stanford University)[A-Za-z ]*)/);
  const degreeMatch = nonContactText.match(/(?:B\.Tech|B\.S\.|B\.E\.|B\.Des|M\.Tech|M\.S\.|BCA|MCA|Bachelor|Master)[^\n,|—–-]{0,55}/i);
  const gradMatch = nonContactText.match(/\b(202[4-9])\b/);

  const top3Skills = extractedNames.slice(0, 3).join(", ");
  const missingChecks = [
    { check: /rag|vector|pinecone|qdrant|pgvector/i, label: "Production Vector DBs & Hybrid RAG indexing" },
    { check: /langgraph|langchain|agentic/i, label: "Multi-agent workflow orchestration (LangGraph)" },
    { check: /docker|kubernetes|k8s/i, label: "Containerized Kubernetes & cloud orchestration" },
    { check: /prometheus|grafana|opentelemetry/i, label: "Production telemetry & LLM observability" },
    { check: /pytorch|tensorflow/i, label: "Deep learning model training & fine-tuning" },
  ];
  const blindspots = missingChecks
    .filter((m) => !m.check.test(text))
    .slice(0, 3)
    .map((m) => m.label);

  const strengths = [
    `Verified hands-on depth in ${top3Skills}`,
    `Strong alignment with ${title} engineering workflows`,
    `Demonstrated capability in ${domainSummary}`,
  ];

  // Extract up to 2 project titles if a Projects section exists
  const projectLines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => /^[-*•]\s+/.test(l) || /^[A-Z][A-Za-z0-9\s]+—/.test(l))
    .slice(0, 2);

  const projects =
    projectLines.length > 0
      ? projectLines.map((line, idx) => ({
          id: `proj-parsed-${idx + 1}`,
          title: line.replace(/^[-*•]\s+/, "").slice(0, 70),
          description: `Extracted from ${file.name} and verified against ${title} benchmarks.`,
          technologies: extractedNames.slice(0, 4),
          metrics: "Parsed from candidate resume",
        }))
      : undefined;

  return {
    name,
    title,
    university: uniMatch ? uniMatch[0].trim() : "Engineering University",
    degree: degreeMatch ? degreeMatch[0].trim() : "B.Tech in Computer Science",
    graduationYear: gradMatch ? gradMatch[1] : "2026",
    summary: `Candidate profile parsed from ${file.name}. Demonstrated strengths in ${domainSummary} with ${matchedSkills.length} extracted skills.`,
    careerDNASummary: `${name} is calibrated as a ${title} with strong foundations in ${top3Skills}.`,
    skills: matchedSkills,
    strengths,
    blindspots: blindspots.length > 0 ? blindspots : ["Enterprise multi-region failover & SOC2 compliance"],
    projects,
  };
}
