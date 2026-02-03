import './Portfolio.css';

function Projects(){
    const projectsData = [
        {
            id: 1,
            title: "Expense Tracker",
            description: "A React application to track daily expenses with categories, search functionality, and local storage persistence. Features include adding/deleting expenses, filtering by category, and calculating totals.",
            tech: ["React", "JavaScript", "CSS", "Local Storage", "useState", "useEffect"],
            status: "Completed",
            features: ["Add/Delete Expenses", "Category Filtering", "Search Functionality", "Data Persistence"]
        },
        {
            id: 2,
            title: "Recipe Book",
            description: "Digital cookbook application to store, search, and manage favorite recipes. Includes features like adding recipes, marking favorites, searching by name, and local storage for data persistence.",
            tech: ["React", "JavaScript", "CSS Grid", "Local Storage", "useState", "useEffect"],
            status: "Completed", 
            features: ["Add/Edit Recipes", "Favorite System", "Search Recipes", "Statistics Dashboard"]
        },
        {
            id: 3,
            title: "Personal Portfolio",
            description: "Modern, responsive portfolio website built with React showcasing my projects, skills, and experience. Features smooth scrolling, glassmorphism design, and mobile-responsive layout.",
            tech: ["React", "CSS3", "Responsive Design", "Flexbox", "Grid"],
            status: "In Progress",
            features: ["Responsive Design", "Modern UI", "Smooth Scrolling", "Component Architecture"]
        }
    ];

    return(
        <section id="projects" className="section">
            <h2 className="section-title">My Projects</h2>
            <div className="projects-grid">
                {projectsData.map((project) => (
                    <div key={project.id} className="project-card">
                        <div className="project-image">
                            {project.title.charAt(0)}
                        </div>
                        <div className="project-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            
                            <div className="project-tech">
                                {project.tech.map((tech, index) => (
                                    <span key={index} className="tech-tag">{tech}</span>
                                ))}
                            </div>

                            <div className="project-features">
                                <h4>Key Features:</h4>
                                <ul>
                                    {project.features.map((feature, index) => (
                                        <li key={index}>{feature}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="project-links">
                                <span className={`project-status ${project.status.toLowerCase().replace(' ', '-')}`}>
                                    {project.status}
                                </span>
                                <span className="coming-soon">GitHub - Coming Soon</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;