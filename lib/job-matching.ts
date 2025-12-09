type Certificate = {
  degree: string
  field: string
  university: string
  gpa: string
}

type Job = {
  title: string
  requirements: string[]
}

export function calculateMatchScore(certificate: Certificate, job: Job): number {
  let score = 0
  let totalWeight = 0

  // Degree level matching (25% weight)
  const degreeWeight = 25
  totalWeight += degreeWeight
  if (job.requirements.some((req) => req.toLowerCase().includes(certificate.degree.toLowerCase()))) {
    score += degreeWeight
  } else if (
    certificate.degree.toLowerCase().includes("master") &&
    job.requirements.some((req) => req.toLowerCase().includes("bachelor"))
  ) {
    // Master's degree satisfies bachelor's requirement
    score += degreeWeight
  }

  // Field of study matching (30% weight)
  const fieldWeight = 30
  totalWeight += fieldWeight
  const fieldKeywords = certificate.field.toLowerCase().split(" ")
  const requirementsText = job.requirements.join(" ").toLowerCase()
  const matchingKeywords = fieldKeywords.filter((keyword) => requirementsText.includes(keyword))
  if (matchingKeywords.length > 0) {
    score += (matchingKeywords.length / fieldKeywords.length) * fieldWeight
  }

  // GPA matching (15% weight)
  const gpaWeight = 15
  totalWeight += gpaWeight
  const gpaValue = Number.parseFloat(certificate.gpa)
  if (!isNaN(gpaValue)) {
    if (gpaValue >= 3.8) {
      score += gpaWeight
    } else if (gpaValue >= 3.5) {
      score += gpaWeight * 0.8
    } else if (gpaValue >= 3.0) {
      score += gpaWeight * 0.6
    } else {
      score += gpaWeight * 0.4
    }
  }

  // Skills matching (30% weight)
  const skillsWeight = 30
  totalWeight += skillsWeight
  const commonTechSkills = [
    "react",
    "node",
    "python",
    "java",
    "javascript",
    "typescript",
    "sql",
    "mongodb",
    "aws",
    "docker",
    "kubernetes",
    "machine learning",
    "data science",
    "tensorflow",
    "pytorch",
    "system design",
  ]
  const fieldLower = certificate.field.toLowerCase()
  const matchingSkills = commonTechSkills.filter(
    (skill) => fieldLower.includes(skill) && requirementsText.includes(skill),
  )
  if (matchingSkills.length > 0) {
    score += skillsWeight * Math.min(matchingSkills.length / 3, 1)
  }

  return Math.round((score / totalWeight) * 100)
}

export function rankJobsByMatch(certificate: Certificate, jobs: Job[]): (Job & { matchScore: number })[] {
  return jobs
    .map((job) => ({
      ...job,
      matchScore: calculateMatchScore(certificate, job),
    }))
    .sort((a, b) => b.matchScore - a.matchScore)
}
