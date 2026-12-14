
import { useEffect, useState, type FormEvent } from 'react'
import MapView from './components/MapView'
import {
  checkBackend,
  getReports,
  createReport,
  type AccessibilityReport,
} from './services/api'
import './App.css'

const navigation = [
  'Overview',
  'Explore Routes',
  'Report Obstacle',
  'Community Reports',
  'Analytics',
]

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [notice, setNotice] = useState('')
  const [backendStatus, setBackendStatus] = useState('Checking...')

  const [reports, setReports] = useState<AccessibilityReport[]>([])
  const [reportsLoading, setReportsLoading] = useState(true)
  const [reportsError, setReportsError] = useState('')
  const [reportSubmitting, setReportSubmitting] = useState(false)
  const [reportForm, setReportForm] = useState({
    title: '',
    category: 'Blocked footpath',
    description: '',
    latitude: '17.385',
    longitude: '78.4867',
  })

  // Check backend connection
  useEffect(() => {
    checkBackend()
      .then(() => setBackendStatus('Connected'))
      .catch(() => setBackendStatus('Disconnected'))
  }, [])

  // Fetch community reports from FastAPI
  useEffect(() => {
    getReports()
      .then((data) => {
        setReports(data)
        setReportsError('')
      })
      .catch(() => {
        setReportsError('Unable to load community reports.')
      })
      .finally(() => {
        setReportsLoading(false)
      })
  }, [])

  const verifiedCount = reports.filter(
    (report) => report.status.toLowerCase() === 'verified'
  ).length

  async function handleReportSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setReportSubmitting(true)

    try {
      const createdReport = await createReport({
        title: reportForm.title,
        category: reportForm.category,
        description: reportForm.description,
        latitude: Number(reportForm.latitude),
        longitude: Number(reportForm.longitude),
      })

      setReports((currentReports) => [createdReport, ...currentReports])
      setReportForm({
        title: '',
        category: 'Blocked footpath',
        description: '',
        latitude: '17.385',
        longitude: '78.4867',
      })
      setNotice('Accessibility report submitted successfully.')
      setActivePage('Community Reports')
    } catch {
      setNotice('Unable to submit the report. Please try again.')
    } finally {
      setReportSubmitting(false)
    }
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">A</div>
          <div>
            <h2>AccessPath</h2>
            <span>AI ACCESSIBILITY</span>
          </div>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          {navigation.map((item) => (
            <button
              key={item}
              className={`nav-item ${activePage === item ? 'active' : ''}`}
              onClick={() => {
                setActivePage(item)
                setNotice(`${item} section selected.`)
              }}
            >
              <span className="nav-dot" />
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span>Need assistance?</span>
            <p>Help make pedestrian journeys more accessible.</p>
            <button
              onClick={() =>
                setNotice('Accessibility support selected.')
              }
            >
              Get support →
            </button>
          </div>

          <div className="profile">
            <div className="avatar">U</div>
            <div>
              <strong>Project User</strong>
              <span>Explorer account</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">
              Workspace / {activePage}
            </span>
            <h1>{activePage}</h1>
          </div>

          <div className="topbar-right">
            <span
              className="status"
              style={{
                color:
                  backendStatus === 'Connected'
                    ? 'green'
                    : backendStatus === 'Disconnected'
                      ? 'red'
                      : 'inherit',
              }}
            >
              Backend: {backendStatus}
            </span>

            <span className="status">
              <span /> System overview
            </span>

            <div className="top-avatar">U</div>
          </div>
        </header>

        {notice && (
          <div className="notice">
            {notice}
            <button onClick={() => setNotice('')}>×</button>
          </div>
        )}

        {activePage === 'Report Obstacle' ? (
          <section className="panel report-form-panel">
            <div className="panel-header">
              <div>
                <span className="eyebrow">COMMUNITY CONTRIBUTION</span>
                <h3>Report an accessibility obstacle</h3>
              </div>
            </div>

            <form className="report-form" onSubmit={handleReportSubmit}>
              <label htmlFor="report-title">Obstacle title</label>
              <input
                id="report-title"
                required
                value={reportForm.title}
                onChange={(event) =>
                  setReportForm((current) => ({
                    ...current,
                    title: event.target.value,
                  }))
                }
                placeholder="Example: Missing curb ramp"
              />

              <label htmlFor="report-category">Category</label>
              <select
                id="report-category"
                value={reportForm.category}
                onChange={(event) =>
                  setReportForm((current) => ({
                    ...current,
                    category: event.target.value,
                  }))
                }
              >
                <option>Blocked footpath</option>
                <option>Missing curb ramp</option>
                <option>Stairs or steps</option>
                <option>Broken pavement</option>
                <option>Other obstruction</option>
              </select>

              <label htmlFor="report-description">Description</label>
              <textarea
                id="report-description"
                required
                rows={4}
                value={reportForm.description}
                onChange={(event) =>
                  setReportForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                placeholder="Describe the obstacle and nearby landmarks"
              />

              <div className="coordinate-grid">
                <div>
                  <label htmlFor="report-latitude">Latitude</label>
                  <input
                    id="report-latitude"
                    type="number"
                    required
                    step="any"
                    min="-90"
                    max="90"
                    value={reportForm.latitude}
                    onChange={(event) =>
                      setReportForm((current) => ({
                        ...current,
                        latitude: event.target.value,
                      }))
                    }
                  />
                </div>
                <div>
                  <label htmlFor="report-longitude">Longitude</label>
                  <input
                    id="report-longitude"
                    type="number"
                    required
                    step="any"
                    min="-180"
                    max="180"
                    value={reportForm.longitude}
                    onChange={(event) =>
                      setReportForm((current) => ({
                        ...current,
                        longitude: event.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <button
                className="primary-button"
                type="submit"
                disabled={reportSubmitting}
              >
                {reportSubmitting ? 'Submitting...' : 'Submit report'}
              </button>
            </form>
          </section>
        ) : activePage === 'Community Reports' ? (
          <section className="panel community-page">
            <div className="panel-header">
              <div>
                <span className="eyebrow">COMMUNITY CONTRIBUTIONS</span>
                <h3>Accessibility reports</h3>
              </div>
              <button
                className="primary-button"
                onClick={() => setActivePage('Report Obstacle')}
              >
                Report obstacle
              </button>
            </div>

            {reportsLoading ? (
              <div className="empty-state">
                <strong>Loading community reports...</strong>
              </div>
            ) : reportsError ? (
              <div className="empty-state">
                <strong>{reportsError}</strong>
              </div>
            ) : reports.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">＋</div>
                <strong>No community reports yet</strong>
                <p>Be the first to report an accessibility obstacle.</p>
              </div>
            ) : (
              <div className="report-list">
                {reports.map((report) => (
                  <div className="stat-card" key={report.id}>
                    <span className="stat-label">{report.category}</span>
                    <h3>{report.title}</h3>
                    <p>{report.description}</p>
                    <small>
                      Location: {report.latitude}, {report.longitude}
                    </small>
                    <p>Status: <strong>{report.status}</strong></p>
                    <small>
                      Submitted: {new Date(report.created_at).toLocaleString()}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
        <section className="welcome-section">
          <div>
            <span className="eyebrow">
              ACCESSIBILITY INTELLIGENCE PLATFORM
            </span>

            <h2>Move freely. Explore confidently.</h2>

            <p>
              Discover pedestrian routes and understand accessibility
              conditions around your community.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={() => setActivePage('Explore Routes')}
          >
            Explore routes <span>→</span>
          </button>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Community reports</span>
            <strong>{reportsLoading ? '...' : reports.length}</strong>
            <small>Reports received from backend</small>
          </div>

          <div className="stat-card">
            <span className="stat-label">Verified obstacles</span>
            <strong>{reportsLoading ? '...' : verifiedCount}</strong>
            <small>Reports marked as verified</small>
          </div>

          <div className="stat-card">
            <span className="stat-label">Accessible routes</span>
            <strong>--</strong>
            <small>Routing service not connected</small>
          </div>

          <div className="stat-card">
            <span className="stat-label">Community activity</span>
            <strong>{reportsLoading ? '...' : reports.length}</strong>
            <small>Total submitted reports</small>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel map-panel">
            <div className="panel-header">
              <div>
                <span className="eyebrow">DISCOVER YOUR AREA</span>
                <h3>Pedestrian accessibility map</h3>
              </div>

              <span className="preview-tag">Preview</span>
            </div>

            <MapView reports={reports} />

            <p className="map-note">
              Explore real geographic map data. Accessibility
              information and verified pedestrian routes are not
              yet connected.
            </p>
          </div>

          <div className="panel route-panel">
            <span className="eyebrow">SMART MOBILITY</span>

            <h3>Plan a pedestrian journey</h3>

            <p>
              Find a route based on your accessibility preferences.
            </p>

            <label htmlFor="start">Starting point</label>
            <input
              id="start"
              placeholder="Enter starting location"
            />

            <label htmlFor="destination">Destination</label>
            <input
              id="destination"
              placeholder="Enter destination"
            />

            <div className="preference">
              <span>Route preference</span>
              <strong>Avoid stairs</strong>
            </div>

            <button
              className="primary-button full-button"
              onClick={() => {
                setActivePage('Explore Routes')
                setNotice(
                  'Route planning interface selected. Routing service is not connected yet.'
                )
              }}
            >
              Plan a route →
            </button>
          </div>
        </section>

        <section className="panel reports-panel">
          <div className="panel-header">
            <div>
              <span className="eyebrow">
                COMMUNITY CONTRIBUTIONS
              </span>

              <h3>Accessibility reports</h3>
            </div>

            <button
              className="secondary-button"
              onClick={() => setActivePage('Community Reports')}
            >
              View reports →
            </button>
          </div>

          {reportsLoading ? (
            <div className="empty-state">
              <strong>Loading community reports...</strong>
            </div>
          ) : reportsError ? (
            <div className="empty-state">
              <strong>{reportsError}</strong>
              <button
                className="secondary-button"
                onClick={() => window.location.reload()}
              >
                Retry
              </button>
            </div>
          ) : reports.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">＋</div>

              <strong>No community reports yet</strong>

              <p>
                Reported obstacles and verified updates will appear here.
              </p>

              <button
                className="primary-button"
                onClick={() => setActivePage('Report Obstacle')}
              >
                Report an obstacle
              </button>
            </div>
          ) : (
            <div className="report-list">
              {reports.map((report) => (
                <div className="stat-card" key={report.id}>
                  <span className="stat-label">
                    {report.category}
                  </span>

                  <h3>{report.title}</h3>

                  <p>{report.description}</p>

                  <small>
                    Location: {report.latitude}, {report.longitude}
                  </small>

                  <p>
                    Status: <strong>{report.status}</strong>
                  </p>

                  <small>
                    Submitted: {new Date(report.created_at).toLocaleString()}
                  </small>
                </div>
              ))}
            </div>
          )}
        </section>
          </>
        )}

        <footer>
          AccessPath AI · Building more accessible pedestrian journeys
        </footer>
      </main>
    </div>
  )
}

export default App
