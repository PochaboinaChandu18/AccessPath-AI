
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || ''
).replace(/\/$/, '')

export interface AccessibilityReport {
  id: number
  title: string
  category: string
  description: string
  latitude: number
  longitude: number
  status: string
  created_at: string
}

export interface ReportCreate {
  title: string
  category: string
  description: string
  latitude: number
  longitude: number
}

export async function checkBackend() {
  const response = await fetch(`${API_BASE_URL}/api/health`)

  if (!response.ok) {
    throw new Error('Backend connection failed')
  }

  return response.json()
}

export async function getReports(): Promise<AccessibilityReport[]> {
  const response = await fetch(`${API_BASE_URL}/api/reports/`)

  if (!response.ok) {
    throw new Error('Could not fetch reports')
  }

  const data = await response.json()
  return data.reports
}

export async function createReport(
  report: ReportCreate
): Promise<AccessibilityReport> {
  const response = await fetch(`${API_BASE_URL}/api/reports/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(report),
  })

  if (!response.ok) {
    throw new Error('Could not create report')
  }

  const data = await response.json()
  return data.report
}
