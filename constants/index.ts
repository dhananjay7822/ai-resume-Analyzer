export const resumes: Resume[] = [
  {
    id: "1",
    companyName: "Google",
    jobTitle: "Frontend Developer",
    imagePath: "/images/resume_01.png",
    resumePath: "/resumes/resume-1.pdf",
    feedback: {
      overallScore: 85,
      ATS: {
        score: 90,
        tips: [],
      },
      toneAndStyle: {
        score: 90,
        tips: [],
      },
      content: {
        score: 90,
        tips: [],
      },
      structure: {
        score: 90,
        tips: [],
      },
      skills: {
        score: 90,
        tips: [],
      },
    },
  },
  {
    id: "2",
    companyName: "Microsoft",
    jobTitle: "Cloud Engineer",
    imagePath: "/images/resume_02.png",
    resumePath: "/resumes/resume-2.pdf",
    feedback: {
      overallScore: 55,
      ATS: {
        score: 90,
        tips: [],
      },
      toneAndStyle: {
        score: 90,
        tips: [],
      },
      content: {
        score: 90,
        tips: [],
      },
      structure: {
        score: 90,
        tips: [],
      },
      skills: {
        score: 90,
        tips: [],
      },
    },
  },
  {
    id: "3",
    companyName: "Apple",
    jobTitle: "iOS Developer",
    imagePath: "/images/resume_03.png",
    resumePath: "/resumes/resume-3.pdf",
    feedback: {
      overallScore: 75,
      ATS: {
        score: 90,
        tips: [],
      },
      toneAndStyle: {
        score: 90,
        tips: [],
      },
      content: {
        score: 90,
        tips: [],
      },
      structure: {
        score: 90,
        tips: [],
      },
      skills: {
        score: 90,
        tips: [],
      },
    },
  },
  {
    id: "4",
    companyName: "Google",
    jobTitle: "Frontend Developer",
    imagePath: "/images/resume_01.png",
    resumePath: "/resumes/resume-1.pdf",
    feedback: {
      overallScore: 85,
      ATS: {
        score: 90,
        tips: [],
      },
      toneAndStyle: {
        score: 90,
        tips: [],
      },
      content: {
        score: 90,
        tips: [],
      },
      structure: {
        score: 90,
        tips: [],
      },
      skills: {
        score: 90,
        tips: [],
      },
    },
  },
  {
    id: "5",
    companyName: "Microsoft",
    jobTitle: "Cloud Engineer",
    imagePath: "/images/resume_02.png",
    resumePath: "/resumes/resume-2.pdf",
    feedback: {
      overallScore: 55,
      ATS: {
        score: 90,
        tips: [],
      },
      toneAndStyle: {
        score: 90,
        tips: [],
      },
      content: {
        score: 90,
        tips: [],
      },
      structure: {
        score: 90,
        tips: [],
      },
      skills: {
        score: 90,
        tips: [],
      },
    },
  },
  {
    id: "6",
    companyName: "Apple",
    jobTitle: "iOS Developer",
    imagePath: "/images/resume_03.png",
    resumePath: "/resumes/resume-3.pdf",
    feedback: {
      overallScore: 75,
      ATS: {
        score: 90,
        tips: [],
      },
      toneAndStyle: {
        score: 90,
        tips: [],
      },
      content: {
        score: 90,
        tips: [],
      },
      structure: {
        score: 90,
        tips: [],
      },
      skills: {
        score: 90,
        tips: [],
      },
    },
  },
];

export const AIResponseFormat = `{
  "overallScore": 85,
  "ATS": {
    "score": 85,
    "tips": [
      {
        "type": "good",
        "tip": "Clear job titles"
      },
      {
        "type": "improve",
        "tip": "Add more metrics"
      }
    ]
  },
  "toneAndStyle": {
    "score": 75,
    "tips": [
      {
        "type": "good",
        "tip": "Professional tone"
      },
      {
        "type": "improve",
        "tip": "Vary sentence structure",
        "explanation": "Add more diversity to how you phrase accomplishments"
      }
    ]
  },
  "content": {
    "score": 80,
    "tips": [
      {
        "type": "good",
        "tip": "Specific achievements"
      },
      {
        "type": "improve",
        "tip": "Add action verbs",
        "explanation": "Start bullets with stronger action verbs"
      }
    ]
  },
  "structure": {
    "score": 75,
    "tips": [
      {
        "type": "good",
        "tip": "Clear sections"
      },
      {
        "type": "improve",
        "tip": "Consistent formatting",
        "explanation": "Ensure consistent spacing and bullet formatting"
      }
    ]
  },
  "skills": {
    "score": 80,
    "tips": [
      {
        "type": "good",
        "tip": "Relevant technologies"
      },
      {
        "type": "improve",
        "tip": "Add proficiency levels",
        "explanation": "Include expertise levels for each skill"
      }
    ]
  }
}`;

export const prepareInstructions = ({
  jobTitle,
  jobDescription,
}: {
  jobTitle: string;
  jobDescription: string;
}) =>
  `You are an expert in ATS (Applicant Tracking System) and resume analysis.
Please analyze and rate this resume and suggest how to improve it.
The rating can be low if the resume is bad.
Be thorough and detailed. Don't be afraid to point out any mistakes or areas for improvement.
If there is a lot to improve, don't hesitate to give low scores. This is to help the user improve their resume.
If available, use the job description for the job user is applying to give more detailed feedback.

Job Title: ${jobTitle}
Job Description: ${jobDescription}

IMPORTANT: Return ONLY valid JSON with no additional text, markdown formatting, or code blocks.
The JSON must follow this exact structure:
${AIResponseFormat}

Do not wrap the JSON in backticks or any markdown formatting.
Ensure all strings in the JSON are properly escaped.
Do not include any explanatory text before or after the JSON.`;
