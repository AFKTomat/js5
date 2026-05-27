import { Link, NavLink, Navigate, Route, Routes, useParams } from 'react-router-dom'

const works = [
  {
    id: 1,
    slug: 'designing-dashboards',
    year: '2020',
    category: 'Dashboard',
    title: 'Designing Dashboards',
    shortText:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.',
    detailTitle: 'Designing Dashboards with usability in mind',
    accent: 'accent-dashboard',
  },
  {
    id: 2,
    slug: 'vibrant-portraits-2020',
    year: '2018',
    category: 'Illustration',
    title: 'Vibrant Portraits of 2020',
    shortText:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.',
    detailTitle: 'Vibrant Portraits of 2020',
    accent: 'accent-portrait',
  },
  {
    id: 3,
    slug: '36-days-of-malayalam-type',
    year: '2018',
    category: 'Typography',
    title: '36 Days of Malayalam type',
    shortText:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.',
    detailTitle: '36 Days of Malayalam type',
    accent: 'accent-type',
  },
  {
    id: 4,
    slug: 'components',
    year: '2018',
    category: 'Components, Design',
    title: 'Components',
    shortText:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.',
    detailTitle: 'Components',
    accent: 'accent-components',
  },
]

function Layout({ children }) {
  return (
    <div className="page">
      <header className="header">
        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink
            to="/works"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Works
          </NavLink>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="socials">
          <span>Facebook</span>
          <span>Instagram</span>
          <span>Twitter</span>
          <span>LinkedIn</span>
        </div>
        <p>Copyright 2020 All rights reserved</p>
      </footer>
    </div>
  )
}

function HomePage() {
  return (
    <Layout>
      <section className="hero">
        <div>
          <h1>
            Hi, I am John,
            <br />
            Creative Technologist
          </h1>
          <p className="lead">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit
            officia consequat duis enim velit mollit.
          </p>
          <button type="button" className="resume-btn">
            Download Resume
          </button>
        </div>
        <div className="avatar" aria-hidden="true">
          J
        </div>
      </section>

      <section className="recent-posts">
        <div className="section-head">Recent posts</div>
        <div className="post-grid">
          <article className="post-card">
            <h3>Making a design system from scratch</h3>
            <p className="meta">12 Feb 2020 | Design, Pattern</p>
            <p>
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit
              officia consequat duis enim velit mollit.
            </p>
          </article>
          <article className="post-card">
            <h3>Creating pixel perfect icons in Figma</h3>
            <p className="meta">12 Feb 2020 | Figma, Icon Design</p>
            <p>
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit
              officia consequat duis enim velit mollit.
            </p>
          </article>
        </div>
      </section>

      <section className="featured">
        <div className="section-head">Featured works</div>
        <div className="work-list">
          {works.slice(0, 3).map((work) => (
            <article className="work-item" key={work.id}>
              <div className={`work-thumb ${work.accent}`} aria-hidden="true" />
              <div>
                <h3>
                  <Link to={`/works/${work.slug}`}>{work.title}</Link>
                </h3>
                <p className="meta">
                  <span className="year">{work.year}</span> {work.category}
                </p>
                <p>{work.shortText}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  )
}

function WorksPage() {
  return (
    <Layout>
      <section className="works-page">
        <h1 className="page-title">Work</h1>
        <div className="work-list">
          {works.map((work) => (
            <article className="work-item" key={work.id}>
              <div className={`work-thumb ${work.accent}`} aria-hidden="true" />
              <div>
                <h3>
                  <Link to={`/works/${work.slug}`}>{work.title}</Link>
                </h3>
                <p className="meta">
                  <span className="year">{work.year}</span> {work.category}
                </p>
                <p>{work.shortText}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  )
}

function WorkDetailsPage() {
  const { slug } = useParams()
  const currentWork = works.find((work) => work.slug === slug)

  if (!currentWork) {
    return <Navigate to="/works" replace />
  }

  return (
    <Layout>
      <section className="work-detail">
        <h1>{currentWork.detailTitle}</h1>
        <p>
          <span className="badge">{currentWork.year}</span> {currentWork.category}
        </p>
        <p>{currentWork.shortText}</p>
        <div className={`detail-cover ${currentWork.accent}`} />
        <h2>Heading 1</h2>
        <h3>Heading 2</h3>
        <p>{currentWork.shortText}</p>
        <div className="detail-image detail-a" />
        <div className="detail-image detail-b" />
      </section>
    </Layout>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/works" element={<WorksPage />} />
      <Route path="/works/:slug" element={<WorkDetailsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
