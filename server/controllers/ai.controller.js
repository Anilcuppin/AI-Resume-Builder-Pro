const { GoogleGenerativeAI } = require('@google/generative-ai');

let genAI = null;

const getGenAI = () => {
  if (!genAI && process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here') {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return genAI;
};

const generateText = async (prompt) => {
  const client = getGenAI();
  if (!client) {
    return null; // Will fall back to mock responses
  }
  try {
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error('Gemini API error:', error.message);
    return null;
  }
};

// ─── Mock responses (used when API key not set) ───────────────────────────────

const mockSummary = (data) =>
  `Results-driven ${data.jobRole || 'Software Engineer'} with ${data.yearsExperience || '2+'} years of experience in ${(data.skills || ['software development']).join(', ')}. Proven track record of delivering scalable, high-performance solutions and collaborating with cross-functional teams. Passionate about building innovative products that create real-world impact. Strong foundation in ${data.education || 'Computer Science'} with hands-on expertise in modern development workflows.`;

const mockBullets = (role, company) => [
  `Designed and developed scalable microservices architecture for ${company || 'the company'}, reducing API response time by 40%`,
  `Led a team of 4 engineers to deliver ${role || 'software'} features on time, achieving 98% sprint completion rate`,
  `Implemented CI/CD pipelines using GitHub Actions, cutting deployment time from 2 hours to 15 minutes`,
  `Optimized database queries and indexing strategies, improving application performance by 35%`,
  `Collaborated with product and design teams to deliver pixel-perfect, accessible UI components`,
];

const mockCoverLetter = (data) =>
  `Dear Hiring Manager at ${data.company || 'Your Company'},

I am writing to express my strong interest in the ${data.jobRole || 'Software Engineer'} position. With my background in ${(data.skills || ['full-stack development']).join(', ')}, I am confident I can contribute meaningfully to your team.

In my previous roles, I have consistently delivered high-quality software solutions while maintaining a focus on performance, scalability, and user experience. My experience with ${(data.skills || ['modern technologies']).slice(0, 3).join(', ')} aligns perfectly with the requirements outlined in your job description.

I am particularly excited about the opportunity to join ${data.company || 'your organization'} because of its commitment to innovation and technical excellence. I believe my skills and enthusiasm make me an ideal candidate for this role.

I would welcome the opportunity to discuss how my background and passion for technology can contribute to your team's success.

Best regards,
${data.name || 'Your Name'}`;

const mockATSMatch = (resumeContent, jobDescription) => {
  const resumeText = JSON.stringify(resumeContent).toLowerCase();
  const jdWords = jobDescription.toLowerCase().split(/\s+/).filter(w => w.length > 4);
  const matched = jdWords.filter(w => resumeText.includes(w));
  const score = Math.min(95, Math.round((matched.length / Math.max(jdWords.length, 1)) * 100) + 30);

  return {
    score: Math.max(45, score),
    matchedSkills: ['JavaScript', 'React', 'Node.js', 'REST APIs', 'Git'],
    missingSkills: ['Docker', 'AWS', 'Kubernetes', 'GraphQL'],
    suggestions: [
      'Add quantified achievements to your experience bullets',
      'Include Docker and cloud platform experience',
      'Mention Agile/Scrum methodology in your summary',
      'Add a dedicated technical skills section with the exact tools mentioned in the JD',
    ],
  };
};

// ─── Controllers ──────────────────────────────────────────────────────────────

// POST /api/ai/generate-summary
const generateSummary = async (req, res) => {
  try {
    const { jobRole, skills, yearsExperience, education } = req.body;

    const prompt = `You are an expert resume writer. Generate a professional, ATS-optimized 3-4 sentence resume summary for:
- Target Role: ${jobRole || 'Software Engineer'}
- Years of Experience: ${yearsExperience || '2+'}
- Key Skills: ${(skills || []).join(', ')}
- Education: ${education || 'Computer Science'}

Requirements:
- Start with a strong adjective (Results-driven, Innovative, Passionate, etc.)
- Include specific skills mentioned
- Mention impact/value delivered
- Keep it under 80 words
- No markdown, plain text only
- Do NOT include personal name`;

    let summary = await generateText(prompt);
    if (!summary) {
      summary = mockSummary({ jobRole, skills, yearsExperience, education });
    }

    res.json({ success: true, summary: summary.trim() });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to generate summary.' });
  }
};

// POST /api/ai/generate-bullets
const generateBullets = async (req, res) => {
  try {
    const { role, company, responsibilities, skills, duration } = req.body;

    const prompt = `Generate 4-5 strong, quantified resume bullet points for this work experience:
- Job Title: ${role || 'Software Engineer'}
- Company: ${company || 'Tech Company'}
- Duration: ${duration || '1-2 years'}
- Responsibilities/Duties: ${responsibilities || 'software development and team collaboration'}
- Skills Used: ${(skills || []).join(', ')}

Requirements:
- Start each bullet with a strong action verb (Built, Designed, Led, Optimized, Implemented, etc.)
- Include specific metrics, percentages, or numbers where possible
- Be specific and technical
- Each bullet 1-2 lines max
- Return ONLY the bullets, one per line, starting with "•"
- No extra text or explanation`;

    let text = await generateText(prompt);
    let bullets;

    if (text) {
      bullets = text
        .split('\n')
        .map(l => l.trim())
        .filter(l => l.startsWith('•') || l.startsWith('-') || l.startsWith('*'))
        .map(l => l.replace(/^[•\-*]\s*/, '').trim())
        .filter(l => l.length > 10);
    } else {
      bullets = mockBullets(role, company);
    }

    res.json({ success: true, bullets });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to generate bullets.' });
  }
};

// POST /api/ai/generate-cover-letter
const generateCoverLetter = async (req, res) => {
  try {
    const { name, jobRole, company, skills, resumeSummary, jobDescription } = req.body;

    const prompt = `Write a professional, personalized cover letter for:
- Applicant Name: ${name}
- Target Role: ${jobRole}
- Company: ${company}
- Key Skills: ${(skills || []).join(', ')}
- Resume Summary: ${resumeSummary || ''}
- Job Description (first 500 chars): ${(jobDescription || '').substring(0, 500)}

Format:
- Professional greeting
- Opening paragraph (why interested in role + company)
- Middle paragraph (key achievements and skills matching the role)  
- Closing paragraph (call to action)
- Sign-off
Keep it under 350 words. Plain text, no markdown.`;

    let coverLetter = await generateText(prompt);
    if (!coverLetter) {
      coverLetter = mockCoverLetter({ name, jobRole, company, skills });
    }

    res.json({ success: true, coverLetter: coverLetter.trim() });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to generate cover letter.' });
  }
};

// POST /api/ai/match-job-description
const matchJobDescription = async (req, res) => {
  try {
    const { resumeContent, jobDescription } = req.body;

    if (!jobDescription) {
      return res.status(400).json({ success: false, message: 'Job description is required.' });
    }

    const resumeText = JSON.stringify(resumeContent);
    const prompt = `You are an ATS (Applicant Tracking System) analyzer. Compare this resume against the job description.

Resume Content: ${resumeText.substring(0, 2000)}

Job Description: ${jobDescription.substring(0, 1500)}

Analyze and return a JSON object (no markdown, just raw JSON) with:
{
  "score": <number 0-100>,
  "matchedSkills": [<array of skills found in both resume and JD>],
  "missingSkills": [<array of important skills in JD but missing from resume>],
  "suggestions": [<array of 4-5 specific actionable improvement suggestions>]
}`;

    let result;
    const text = await generateText(prompt);

    if (text) {
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        result = jsonMatch ? JSON.parse(jsonMatch[0]) : mockATSMatch(resumeContent, jobDescription);
      } catch {
        result = mockATSMatch(resumeContent, jobDescription);
      }
    } else {
      result = mockATSMatch(resumeContent, jobDescription);
    }

    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to analyze job description.' });
  }
};

// POST /api/ai/suggest-skills
const suggestSkills = async (req, res) => {
  try {
    const { currentSkills, jobRole } = req.body;

    const prompt = `Based on the job role "${jobRole || 'Software Engineer'}" and current skills: ${(currentSkills || []).join(', ')}, suggest 8-10 additional skills that would make the candidate more competitive. Return only a JSON array of skill names, no explanation.`;

    let skills;
    const text = await generateText(prompt);

    if (text) {
      try {
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        skills = jsonMatch ? JSON.parse(jsonMatch[0]) : [];
      } catch {
        skills = ['Docker', 'Kubernetes', 'AWS', 'GraphQL', 'Redis', 'TypeScript', 'CI/CD', 'Microservices'];
      }
    } else {
      skills = ['Docker', 'Kubernetes', 'AWS', 'GraphQL', 'Redis', 'TypeScript', 'CI/CD', 'System Design'];
    }

    res.json({ success: true, suggestedSkills: skills });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to suggest skills.' });
  }
};

// POST /api/ai/improve-text
const improveText = async (req, res) => {
  try {
    const { text, type } = req.body; // type: 'summary' | 'bullet' | 'description'

    const prompt = `Improve this resume ${type || 'text'} to be more professional, impactful, and ATS-friendly:

"${text}"

Return only the improved version, no explanation, no quotes.`;

    let improved = await generateText(prompt);
    if (!improved) improved = text;

    res.json({ success: true, improved: improved.trim() });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to improve text.' });
  }
};

module.exports = {
  generateSummary,
  generateBullets,
  generateCoverLetter,
  matchJobDescription,
  suggestSkills,
  improveText,
};
