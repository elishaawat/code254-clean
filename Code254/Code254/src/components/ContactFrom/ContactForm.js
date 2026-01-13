import React, { useState, useEffect } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebaseConfig";

const ContactForm = () => {
  const [user, setUser] = useState(null);
  const [forms, setForms] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    message: ''
  });

  const [validator] = useState(new SimpleReactValidator({ className: 'errorMessage' }));

  // Listen to Firebase auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setForms((prev) => ({
          ...prev,
          name: currentUser.displayName || '',
          email: currentUser.email || ''
        }));
      }
    });
    return () => unsubscribe();
  }, []);

  const changeHandler = e => {
    setForms({ ...forms, [e.target.name]: e.target.value });
    if (validator.allValid()) {
      validator.hideMessages();
    } else {
      validator.showMessages();
    }
  };

  const submitHandler = e => {
    e.preventDefault();
    if (validator.allValid()) {
      validator.hideMessages();
      console.log("Form submitted:", forms);
      // Reset only the editable fields
      setForms({
        ...forms,
        subject: '',
        phone: '',
        message: ''
      });
    } else {
      validator.showMessages();
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <div className="row">
        <div className="col-md-6">
          <div className="form-group">
            <label className="input_title">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={forms.name}
              onBlur={changeHandler}
              onChange={changeHandler}
              placeholder="First & last name"
              readOnly={!!user} // only read-only if user is logged in
            />
            {validator.message('name', forms.name, 'required|alpha_space')}
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-group">
            <label className="input_title">Your Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={forms.email}
              onBlur={changeHandler}
              onChange={changeHandler}
              placeholder="name@code254.com"
              readOnly={!!user}
            />
            {validator.message('email', forms.email, 'required|email')}
          </div>
        </div>

        <div className="col-12">
          <div className="form-group">
            <label className="input_title">Your Phone</label>
            <input
              type="phone"
              name="phone"
              className="form-control"
              value={forms.phone}
              onBlur={changeHandler}
              onChange={changeHandler}
              placeholder="+254 7450 403 60"
            />
            {validator.message('phone', forms.phone, 'required|phone')}
          </div>
        </div>

        <div className="col-12">
          <div className="form-group">
            <label className="input_title">Message</label>
            <textarea
              name="message"
              className="form-control"
              value={forms.message}
              onBlur={changeHandler}
              onChange={changeHandler}
              placeholder="Write your message here..."
            />
            {validator.message('message', forms.message, 'required')}
          </div>

          <button type="submit" className="btn btn-primary">
            <span className="btn_label" data-text="Send Message">Send Message</span>
            <span className="btn_icon">
              <i className="fa-solid fa-arrow-up-right"></i>
            </span>
          </button>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
