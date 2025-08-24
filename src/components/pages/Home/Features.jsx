import React from 'react'

const Features = () => {
  return (
    <section id="features" className="py-5">
        <div className="container">
            <h2 className="text-center mb-5">Key Features</h2>
            <div className="row g-4">
                <div className="col-md-4">
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <svg className="feature-icon" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.31-.94-2.31-1.68 0-.84.79-1.43 2-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2 1.39-1.53 0-2.13-.69-2.21-1.64H8.24c.09 1.71 1.37 2.66 2.87 2.97V19h2.25v-1.67c1.52-.29 2.72-1.16 2.72-2.74-.01-2.2-1.9-2.96-3.77-3.45z"/>
                            </svg>
                        </div>
                        <h3>Budget Tracking</h3>
                        <p>Track project budgets and expenses with real-time updates and reporting.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <svg className="feature-icon" viewBox="0 0 24 24">
                                <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                            </svg>
                        </div>
                        <h3>Task Management</h3>
                        <p>Organize and track project tasks with intuitive kanban boards.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <svg className="feature-icon" viewBox="0 0 24 24">
                                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                            </svg>
                        </div>
                        <h3>Team Collaboration</h3>
                        <p>Connect teams and share updates in real-time with built-in messaging.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Features