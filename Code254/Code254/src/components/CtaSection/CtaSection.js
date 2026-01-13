import React, { useState } from 'react';
import Bg from '../../images/backgrounds/bg_image_1.png';
import emailjs from '@emailjs/browser';

const CtaSection = () => {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        countryCode: '+254',
        phone: '',
        time: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const fullPhone = `${formData.countryCode} ${formData.phone}`;

        const templateParams = {
            name: formData.name,
            email: formData.email,
            phone: fullPhone,
            time: formData.time
        };

        emailjs.send(
            'service_8hh2q9p',   // replace with your EmailJS Service ID
            'template_pqdg83k',  // replace with your EmailJS Template ID
            templateParams,
            'FOAprj24Frm50Fmh6'  // replace with your EmailJS Public Key
        ).then((response) => {
            console.log('SUCCESS!', response.status, response.text);
            alert('Your request has been sent!');
            setOpen(false);
            setFormData({ name: '', email: '', countryCode: '+254', phone: '', time: '' });
        }, (err) => {
            console.error('FAILED...', err);
            alert('Oops! Something went wrong. Please try again.');
        });
    };

    const inputStyle = {
        padding: '12px 14px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        fontSize: '15px',
        width: '100%',
        boxSizing: 'border-box'
    };

    const selectStyle = {
        padding: '12px 10px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        fontSize: '15px',
        width: '100%',
        boxSizing: 'border-box'
    };

    return (
        <>
            {/* ORIGINAL SECTION */}
            <section className="calltoaction_section parallaxie" style={{ backgroundImage: `url(${Bg})` }}>
                <div className="container text-center">
                    <div className="heading_block text-white">
                        <h2 className="heading_text">Request a Call Back</h2>
                        <p className="heading_description mb-0">
                            Have a project or idea? Submit your details and our team will call you to discuss how we can bring it to life!
                        </p>
                    </div>

                    {/* ORIGINAL BUTTON STYLE — opens popup */}
                    <button
                        onClick={() => setOpen(true)}
                        className="btn btn-primary"
                    >
                        <span className="btn_label" data-text="Request!">Request!</span>
                        <span className="btn_icon">
                            <i className="fa-solid fa-arrow-up-right"></i>
                        </span>
                    </button>
                </div>
            </section>

            {/* POPUP MODAL */}
            {open && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 9999
                    }}
                >
                    <div
                        style={{
                            background: 'white',
                            padding: '25px',
                            borderRadius: '12px',
                            width: '90%',
                            maxWidth: '400px',
                            boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px'
                        }}
                    >
                        <h3 style={{ textAlign: 'center', marginBottom: '8px' }}>Request a Call Back</h3>
                        <p style={{ textAlign: 'center', fontSize: '14px', color: '#555' }}>
                            Fill in your details and our team will call you shortly.
                        </p>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                style={inputStyle}
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                style={inputStyle}
                            />
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <select
                                    name="countryCode"
                                    value={formData.countryCode}
                                    onChange={handleChange}
                                    required
                                    style={{ ...selectStyle, flex: '0 0 30%' }}
                                >
                                    <option value="+254">🇰🇪 +254</option>
                                    <option value="+255">🇹🇿 +255</option>
                                    <option value="+256">🇺🇬 +256</option>
                                    <option value="+250">🇷🇼 +250</option>
                                    <option value="+1">🇺🇸 +1</option>
                                    <option value="+44">🇬🇧 +44</option>
                                    <option value="+971">🇦🇪 +971</option>
                                </select>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    style={{ ...inputStyle, flex: 1 }}
                                />
                            </div>
                            <input
                                type="text"
                                name="time"
                                placeholder="Best time to reach you?"
                                value={formData.time}
                                onChange={handleChange}
                                style={inputStyle}
                            />

                            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    style={{ flex: 1, padding: '12px', borderRadius: '8px', fontWeight: '600' }}
                                >
                                    Submit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    className="btn"
                                    style={{ flex: 1, padding: '12px', borderRadius: '8px', fontWeight: '600', backgroundColor: '#dc3545', color: '#fff', border: 'none' }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default CtaSection;
