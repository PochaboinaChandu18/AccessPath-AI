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

export interface CreateReportInput {
  title: string
  category: string
  description: string
  latitude: number
  longitude: number
}

interface ReportsResponse {
  total: number
  reports: AccessibilityReport[]
}

interface CreateReportResponse {
  message: string
  report: AccessibilityReport
}

const API_BASE = '/api'

async function parseResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`)
  }

  return response.json() as Promise<T>
}

export async function checkBackend(): Promise<void> {
  await parseResponse<{ status: string }>(await fetch(`${API_BASE}/health`))
}

export async function getReports(): Promise<AccessibilityReport[]> {
  const data = await parseResponse<ReportsResponse>(
    await fetch(`${API_BASE}/reports/`)
  )
  return data.reports
}

export async function createReport(
  report: CreateReportInput
): Promise<AccessibilityReport> {
  const data = await parseResponse<CreateReportResponse>(
    await fetch(`${API_BASE}/reports/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(report),
    })
  )
  return data.report
}
