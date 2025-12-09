// AI-powered job matching algorithm

export interface MatchingCriteria {
  degreeLevel?: string
  fieldOfStudy?: string[]
  minGPA?: number
  skills?: string[]
  yearsExperience?: number
}

export interface Certificate {
  id: string
  student_name: string
  degree: string
  field_of_study: string
  gpa: number
  graduation_date: string
  status: string
}

export interface Job {
  id: string
  title: string
  company: string
  description: string
  requirements: MatchingCriteria
  location: string
  type: string
}

export interface JobMatch {
  graduate_id: string
  job_id: string
  match_score: number
  match_details: {
    degree_match: number
    field_match: number
    gpa_match: number
    overall_fit: string
  }
}

// Degree hierarchy for matching
const DEGREE_HIERARCHY: Record<string, number> = {
  "High School": 1,
  Associate: 2,
  "Associate's": 2,
  Bachelor: 3,
  "Bachelor's": 3,
  Master: 4,
  "Master's": 4,
  PhD: 5,
  Doctorate: 5,
}

/**
 * Calculate match score between a certificate and job requirements
 * Returns score from 0-100
 */
export function calculateMatchScore(certificate: Certificate, job: Job): number {
  let totalScore = 0
  let maxScore = 0

  const requirements = job.requirements || {}

  // 1. Degree Level Match (30 points)
  maxScore += 30
  if (requirements.degreeLevel) {
    const certDegree = getDegreeLevel(certificate.degree)
    const reqDegree = getDegreeLevel(requirements.degreeLevel)

    if (certDegree >= reqDegree) {
      totalScore += 30
    } else if (certDegree === reqDegree - 1) {
      totalScore += 15 // Close match
    }
  } else {
    totalScore += 30 // No requirement, full points
  }

  // 2. Field of Study Match (30 points)
  maxScore += 30
  if (requirements.fieldOfStudy && Array.isArray(requirements.fieldOfStudy)) {
    const certField = certificate.field_of_study.toLowerCase()
    const matchingFields = requirements.fieldOfStudy.filter(
      (field) => certField.includes(field.toLowerCase()) || field.toLowerCase().includes(certField),
    )

    if (matchingFields.length > 0) {
      totalScore += 30
    } else {
      // Check job title for field relevance
      const jobTitle = job.title.toLowerCase()
      if (jobTitle.includes(certField) || certField.includes(jobTitle.split(" ")[0])) {
        totalScore += 20
      }
    }
  } else {
    totalScore += 30 // No requirement, full points
  }

  // 3. GPA Match (20 points)
  maxScore += 20
  if (requirements.minGPA) {
    if (certificate.gpa >= requirements.minGPA) {
      totalScore += 20
    } else if (certificate.gpa >= requirements.minGPA - 0.5) {
      totalScore += 10 // Close to requirement
    }
  } else {
    // Reward high GPAs
    if (certificate.gpa >= 3.7) {
      totalScore += 20
    } else if (certificate.gpa >= 3.5) {
      totalScore += 15
    } else if (certificate.gpa >= 3.0) {
      totalScore += 10
    } else {
      totalScore += 5
    }
  }

  // 4. Verification Status (20 points)
  maxScore += 20
  if (certificate.status === "verified") {
    totalScore += 20
  }

  return Math.round((totalScore / maxScore) * 100)
}

/**
 * Get numerical degree level for comparison
 */
function getDegreeLevel(degree: string): number {
  for (const [key, value] of Object.entries(DEGREE_HIERARCHY)) {
    if (degree.toLowerCase().includes(key.toLowerCase())) {
      return value
    }
  }
  return 0
}

/**
 * Generate job matches for all verified graduates
 */
export async function generateJobMatches(job: Job, certificates: Certificate[]): Promise<JobMatch[]> {
  const matches: JobMatch[] = []

  // Only match with verified certificates
  const verifiedCerts = certificates.filter((cert) => cert.status === "verified")

  for (const cert of verifiedCerts) {
    const matchScore = calculateMatchScore(cert, job)

    // Only create matches above threshold (50%)
    if (matchScore >= 50) {
      matches.push({
        graduate_id: cert.id, // This should be the user ID in production
        job_id: job.id,
        match_score: matchScore,
        match_details: {
          degree_match: getDegreeLevel(cert.degree) >= getDegreeLevel(job.requirements?.degreeLevel || "") ? 100 : 50,
          field_match: matchScore, // Simplified
          gpa_match: cert.gpa >= (job.requirements?.minGPA || 0) ? 100 : 50,
          overall_fit: matchScore >= 80 ? "Excellent" : matchScore >= 70 ? "Good" : "Fair",
        },
      })
    }
  }

  // Sort by match score descending
  return matches.sort((a, b) => b.match_score - a.match_score)
}

/**
 * Find best job matches for a graduate
 */
export function findBestJobsForGraduate(
  certificate: Certificate,
  jobs: Job[],
  limit = 10,
): Array<Job & { matchScore: number }> {
  const jobsWithScores = jobs.map((job) => ({
    ...job,
    matchScore: calculateMatchScore(certificate, job),
  }))

  return jobsWithScores
    .filter((job) => job.matchScore >= 50)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit)
}
