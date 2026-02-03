import './Portfolio.css';
import profileImage from './assets/me.jpeg'

function About(){
    return(
        <section id="about" className="section">
            <h2 className="section-title">About Me</h2>
            <div className="about-content">
                <div className="about-image">
                    <img 
                        src={profileImage} 
                        alt="Geofrey Wambulwa Khisa" 
                        className="profile-image"
                    />
                </div>
                <div className="about-text">
                    <p>
                        Hello! My name is <strong>Geofrey Wambulwa Khisa</strong>, and I'm a passionate Frontend Developer currently pursuing a Bachelor's degree in Software Engineering at university.
                    </p>
                    <p>
                        I started my coding journey by learning React and JavaScript, and I've already built several projects including an Expense Tracker and Recipe Book application. What I love most about programming is the problem-solving aspect and the incredible satisfaction of bringing ideas to life through code.
                    </p>
                    <p>
                        When I'm not coding, you'll find me gaming, reading, reciting poems, or working out at the gym. I believe in maintaining a healthy work-life balance while staying curious and eager to learn new technologies that challenge my skills.
                    </p>
                    <p>
                        Currently, I'm focused on expanding my knowledge in full-stack development and contributing to meaningful projects that make a real difference in society. Looking ahead, I'm also excited about exploring cybersecurity and other cutting-edge areas of technology.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default About;
