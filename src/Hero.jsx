import './Portfolio.css';

function Hero(props) {
    return (
        <section id="home" className="hero">
            <img></img>
            <div className="hero-content">
                <h1>{props.name}</h1>
                <p className="subtitle">Frontend Developer</p>
                <p className="description">
                    I create beautiful and functional web applications using React and modern technologies.
                </p>
                <div className="cta-buttons">
                    <a href="#projects" className="btn btn-primary">View My Work</a>
                    <a href="#contact" className="btn btn-secondary">Get In Touch</a>
                </div>
            </div>
        </section>
    );
}

export default Hero;