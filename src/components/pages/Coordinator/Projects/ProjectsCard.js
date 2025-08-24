import React,{ useState } from 'react';
import dummyProjects from './ProjectList';
import {Link} from 'react-router-dom'
const ProjectsCard = () => {

    const [projectCode, setProjectCode] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [showDetails, setShowDetails] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!projectCode.trim()) {
            setError('Please enter a project code');
            return;
        }

        setLoading(true);
        setError('');

        setTimeout(() => {
            const foundProject = dummyProjects.find(p => p.code === projectCode.toUpperCase());
            if (foundProject) {
                setSelectedProject(foundProject);
                setShowDetails(true);
                setError('');
            } else {
                setError('Invalid Code – No Project Found');
                setSelectedProject(null);
            }
            setLoading(false);
        }, 1000);
    };

    const viewProjectDetails = (project) => {
        setSelectedProject(project);
        setShowDetails(true);
    };

  return (
    <div className="container mt-5">
    {!showDetails ? (
        <ProjectGrid 
            projects={dummyProjects} 
            onViewDetails={viewProjectDetails} 
            handleSubmit={handleSubmit}
            projectCode={projectCode}
            setProjectCode={setProjectCode}
            loading={loading}
            error={error}
        />
    ) : (
        <ProjectDetails 
            project={selectedProject} 
            onBack={() => setShowDetails(false)} 
        />
    )}
</div>
);
}

function ProjectGrid({ projects, onViewDetails, handleSubmit, projectCode, setProjectCode, loading, error }) {
return (
<React.Fragment>
    <h1 className="text-center mb-4">Project Lookup System</h1>
    <form onSubmit={handleSubmit} className="mb-4">
        <div className="input-group">
            <input
                type="text"
                className="form-control"
                placeholder="Enter Project Code"
                value={projectCode}
                onChange={(e) => setProjectCode(e.target.value)}
            />
            <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? <span className="loader"></span> : 'Check Project'}
            </button>
        </div>
        {error && <div className="error-message">{error}</div>}
    </form>

    <div className="row">
        {projects.map(project => (
            <div key={project.code} className="col-md-3 mb-4">
                <div className="card project-card h-100">
                    <div className="card-body d-flex flex-column">
                        <h5 className="card-title">{project.name}</h5>
                        <p className="card-text">Code: {project.code}</p>
                        <p className="card-text">Status: {project.status}</p>
                        <button 
                            className="btn btn-info mt-auto"
                            onClick={() => onViewDetails(project)}
                        >
                            View Full Details
                        </button>
                    </div>
                </div>
            </div>
        ))}
    </div>
</React.Fragment>
);
}

function ProjectDetails({ project, onBack }) {
return (
<div className="card project-card">
    <div className="card-body">
        <h2 className="card-title mb-4">{project.name}</h2>
        
        <div className="row mb-4">
            <div className="col-md-6">
                <h4>Project Information</h4>
                <table className="table">
                    <tbody>
                        <tr><td><strong>Project Code:</strong></td><td>{project.code}</td></tr>
                        <tr><td><strong>Status:</strong></td><td>{project.status}</td></tr>
                        <tr><td><strong>Start Date:</strong></td><td>{project.startDate}</td></tr>
                        <tr><td><strong>Submission Date:</strong></td><td>{project.submissionDate}</td></tr>
                        <tr><td><strong>Department:</strong></td><td>{project.department}</td></tr>
                        <tr><td><strong>Faculty:</strong></td><td>{project.faculty}</td></tr>
                        <tr><td><strong>Level:</strong></td><td>{project.level}</td></tr>
                    </tbody>
                </table>
            </div>
            
            <div className="col-md-6">
                <h4>Team Information</h4>
                <table className="table">
                    <tbody>
                        <tr>
                            <td><strong>Students:</strong></td>
                            <td>
                                {project.students.map((student, index) => (
                                    <div key={index}>
                                        {student.name} ({student.matricNumber})
                                    </div>
                                ))}
                            </td>
                        </tr>
                        <tr><td><strong>Supervisor:</strong></td><td>{project.supervisor}</td></tr>
                        <tr><td><strong>Project Manager:</strong></td><td>{project.manager}</td></tr>
                        <tr><td><strong>Budget:</strong></td><td>{project.budget}</td></tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div className="mb-4">
            <h4>Project Description</h4>
            <p>{project.description}</p>
        </div>

        <div className="mb-4">
            <h4>Technologies Used</h4>
            <div className="d-flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                    <span key={index} className="badge bg-secondary">{tech}</span>
                ))}
            </div>
        </div>

        <div className="mb-4">
            <h4>Project Documents</h4>
            <div className="list-group">
                {project.documents.map((doc, index) => (
                    <Link key={index} to="#" className="list-group-item list-group-item-action">
                        <i className="bi bi-file-earmark-pdf me-2"></i>
                        {doc.name}
                    </Link>
                ))}
            </div>
        </div>

        <button 
            className="btn btn-secondary"
            onClick={onBack}
        >
            Back to Grid View
        </button>
    </div>
</div>
);
  
}

export default ProjectsCard