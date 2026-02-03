import './Portfolio.css';

function Skills(){
    const skillsData = {
        "Frontend Development": [
            "React", "JavaScript (ES6+)", "HTML5", "CSS3", 
            "Responsive Design", "Flexbox & Grid", "JSX"
        ],
        "React Skills": [
            "Components", "useState Hook", "useEffect Hook", 
            "Event Handling", "Props", "Conditional Rendering", "Lists & Keys"
        ],
        "Tools & Technologies": [
            "VS Code", "Vite", "Git", "Browser DevTools", 
            "npm", "Local Storage", "Windows"
        ],
        "Currently Learning": [
            "Full-Stack Development", "Node.js", "Databases", 
            "Backend Development", "Cybersecurity Basics"
        ]
    };

    return(
        <section id="skills" className="section">
            <h2 className="section-title">My Skills</h2>
            <div className="skills-grid">
                {Object.entries(skillsData).map(([category, skills]) => (
                    <div key={category} className="skill-category">
                        <h3>{category}</h3>
                        <div className="skill-list">
                            {skills.map((skill, index) => (
                                <span key={index} className="skill-tag">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;