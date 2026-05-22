import React from 'react';
import './Resume.css';

const Resume = () => {
    return (
        <div className="resume-container">

            {/* Header */}
            <header className="header">
                <h1>LAKSHMI S</h1>
                <p>Bangalore - 560073</p>
                <p>📞 +91-8147268199 | ✉️ lakshmis0865@gmail.com</p>

                <p>
                    LinkedIn:
                    <a
                        href="http://www.linkedin.com/in/lakshmi-s-1a166039b"
                        target="_blank"
                        rel="noreferrer"
                    >
                        lakshmi-s-1a166039b
                    </a>
                </p>

                <p>
                    GitHub:
                    <a
                        href="https://github.com/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        github.com
                    </a>
                </p>
            </header>

            {/* Career Objective */}
            <section className="section">
                <h2>Career Objective</h2>

                <p>
                    Motivated BCA graduate with knowledge of data analysis,
                    web technologies, and problem-solving skills.
                    Seeking a Digital Associate role to apply technical
                    and analytical abilities while contributing to
                    organizational growth.
                </p>
            </section>

            {/* Education */}
            <section className="section">
                <h2>Education</h2>

                <div className="item">
                    <h3>Bachelor of Computer Application (BCA)</h3>

                    <p>
                        Triveni Institute of Commerce and Management,
                        Bangalore University (Pursuing)
                    </p>
                </div>

                <div className="item">
                    <h3>Pre-University College (PUC)</h3>
                    <p>Ascent Pre University College - 2023</p>
                </div>

                <div className="item">
                    <h3>SSLC</h3>
                    <p>S L N Primary and High School - 2021</p>
                </div>
            </section>

            {/* Technical Skills */}
            <section className="section">
                <h2>Technical Skills</h2>

                <ul>
                    <li>Python</li>
                    <li>Java</li>
                    <li>SQL</li>
                    <li>HTML / CSS</li>
                    <li>Cloud Computing (Basic)</li>
                    <li>Data Analysis and Visualization</li>
                </ul>
            </section>

            {/* Tools */}
            <section className="section">
                <h2>Tools & Technologies</h2>

                <ul>
                    <li>Microsoft Excel</li>
                    <li>MS Word</li>
                    <li>PowerPoint</li>
                    <li>Power BI</li>
                    <li>VS Code</li>
                    <li>GitHub</li>
                    <li>MySQL</li>
                </ul>
            </section>

            {/* Other Skills */}
            <section className="section">
                <h2>Other Skills</h2>

                <ul>
                    <li>Communication Skills</li>
                    <li>Problem Solving</li>
                    <li>Collaboration</li>
                    <li>Adaptability</li>
                    <li>Critical Thinking</li>
                </ul>
            </section>

            {/* Projects */}
            <section className="section">
                <h2>Projects</h2>

                <div className="item">
                    <h3>Brain Tumor Detection and Classification</h3>

                    <ul>
                        <li>
                            Built a deep learning model for detecting
                            and classifying brain tumors from MRI images.
                        </li>

                        <li>
                            Used CNN architecture with image preprocessing techniques.
                        </li>

                        <li>
                            Improved prediction accuracy using trained
                            datasets and testing methods.
                        </li>
                    </ul>
                </div>
            </section>

            {/* Internship */}
            <section className="section">
                <h2>Internship</h2>

                <div className="item">
                    <h3>
                        Machine Learning Internship - Truyon Technologies
                    </h3>

                    <ul>
                        <li>
                            Completed Machine Learning project using
                            data preprocessing, visualization,
                            and sentiment prediction.
                        </li>
                    </ul>
                </div>

                <div className="item">
                    <h3>Twitter Sentiment Analysis</h3>

                    <ul>
                        <li>
                            Developed a sentiment classification system
                        </li>

                        <li>
                            Performed data preprocessing, visualization,
                            and sentiment prediction.
                        </li>

                        <li>
                            Used libraries like Pandas, NumPy,
                            Scikit-learn, and Matplotlib.
                        </li>

                        <li>
                            Created interactive dashboards and charts
                            for sentiment insights.
                        </li>
                    </ul>
                </div>
            </section>

            {/* Certifications */}
            <section className="section">
                <h2>Certifications</h2>

                <ul>
                    <li>
                        Soft Skills Certification – Magic Bus India Foundation
                    </li>

                    <li>
                        Power BI Certification – Infosys Springboard
                    </li>

                    <li>
                        Cloud Computing Certification – Simplilearn
                    </li>

                    <li>
                        Mobile Application Development – Infosys Springboard
                    </li>

                    <li>
                        Customer Relationship Management (CRM) & BPO Course
                        – NIIT Foundation
                    </li>
                </ul>
            </section>

            {/* Languages */}
            <section className="section">
                <h2>Languages Known</h2>

                <p>Kannada, English</p>
            </section>

            {/* Interests */}
            <section className="section">
                <h2>Intrests</h2>
                <li>Travelling</li>
                <li>Reading</li>
                <li>Watching Movies</li>

            </section>

        </div>
    );
};

export default Resume;