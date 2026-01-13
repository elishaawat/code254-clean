// File: Scratch_programing.js
import React from 'react';
import Header from '../Header/Header';
import Footer from '../footer/Footer';
import { Link } from 'react-router-dom';
import scratchImage from '../../images/courses/scratch_course_image.webp'; // Replace with your image

const ScratchProgramming = () => {
    return (
        <>
            <Header />

            <section className="page_title_section text-center" style={{ padding: '100px 0', background: '#f7f7f7' }}>
                <div className="container">
                    <h1>Scratch Programming</h1>
                    <p>Learn the basics of coding using Scratch, a visual programming language for kids and beginners.</p>
                    <Link to="/contact" className="btn btn-primary mt-3">
                        Enroll Now
                    </Link>
                </div>
            </section>

            <section className="course_content_section" style={{ padding: '60px 0' }}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <img src={scratchImage} alt="Scratch Programming" style={{ width: '100%', borderRadius: '10px' }} />
                        </div>
                        <div className="col-lg-6">
                            <h2>About This Course</h2>
                            <p>
                                Scratch Programming is a fun and interactive way to introduce young learners to coding. 
                                In this course, students will learn how to create animations, games, and interactive stories.
                            </p>
                            <ul>
                                <li>Learn the basics of Scratch</li>
                                <li>Create interactive stories and games</li>
                                <li>Understand fundamental programming concepts</li>
                                <li>Develop problem-solving and logical thinking skills</li>
                            </ul>
                            <Link to="/contact" className="btn btn-outline-primary mt-3">
                                Start Learning
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default ScratchProgramming;
