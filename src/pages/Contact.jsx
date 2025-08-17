import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiLinkedin, FiGithub, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { FaTelegramPlane } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [activeField, setActiveField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/salotagiabhishek@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: "New message from your portfolio",
          _template: "box"
        })
      });
      
      const result = await response.json();
      if (result.success === "true") {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const contactMethods = [
    {
      icon: <FiMail className="contact-icon" />,
      title: "Email",
      value: "salotagiabhishek@gmail.com",
      link: "mailto:salotagiabhishek@gmail.com"
    },
    {
      icon: <FiLinkedin className="contact-icon" />,
      title: "LinkedIn",
      value: "abhishek-salotagi",
      link: "https://linkedin.com/in/abhishek-salotagi-9aa455219"
    },
    {
      icon: <FiGithub className="contact-icon" />,
      title: "GitHub",
      value: "Salotagiabhishek",
      link: "https://github.com/Salotagiabhishek"
    },
    {
      icon: <SiLeetcode className="contact-icon" />,
      title: "LeetCode",
      value: "salotagiabhishek",
      link: "https://leetcode.com/salotagiabhishek"
    },
    {
      icon: <FaTelegramPlane className="contact-icon" />,
      title: "Telegram",
      value: "@abhishek_salotagi",
      link: "https://t.me/abhishek_salotagi"
    },
    {
      icon: <FiMapPin className="contact-icon" />,
      title: "Location",
      value: "Bengaluru, India"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const cardHover = {
    scale: 1.03,
    boxShadow: "0 15px 30px rgba(56, 189, 248, 0.3)",
    transition: { duration: 0.3 }
  };

  return (
    <motion.main 
      className="contact-main"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="contact-container">
        <motion.div 
          className="contact-header"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <h1 className="contact-title">
            <span className="title-highlight">Let's Build Something Amazing</span>
            <span className="title-decoration"></span>
          </h1>
          <p className="contact-subtitle">
            Whether you have a project in mind or just want to chat about tech, I'd love to hear from you.
            Currently available for exciting opportunities.
          </p>
        </motion.div>

        <motion.section 
          className="contact-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            className="contact-form-section"
            variants={itemVariants}
            whileHover={{
              boxShadow: "0 25px 50px rgba(15, 23, 42, 0.3)"
            }}
          >
            <div className="form-wrapper">
              <h2 className="form-title">
                <span className="form-title-icon">💬</span>
                Direct Message
              </h2>
              
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setActiveField('name')}
                    onBlur={() => setActiveField(null)}
                    placeholder=" "
                    required
                    className="form-input"
                  />
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <div className={`input-underline ${activeField === 'name' ? 'active' : ''}`}></div>
                  <div className="input-highlight"></div>
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setActiveField('email')}
                    onBlur={() => setActiveField(null)}
                    placeholder=" "
                    required
                    className="form-input"
                  />
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <div className={`input-underline ${activeField === 'email' ? 'active' : ''}`}></div>
                  <div className="input-highlight"></div>
                </div>

                <div className="form-group">
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setActiveField('message')}
                    onBlur={() => setActiveField(null)}
                    placeholder=" "
                    required
                    className="form-textarea"
                  ></textarea>
                  <label htmlFor="message" className="form-label">Your Message</label>
                  <div className={`input-underline ${activeField === 'message' ? 'active' : ''}`}></div>
                  <div className="input-highlight"></div>
                </div>

                <motion.button 
                  type="submit" 
                  className="submit-btn" 
                  disabled={isSubmitting}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 10px 20px rgba(56, 189, 248, 0.4)"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <div className="submit-loader">
                      <div className="loader-circle"></div>
                      <div className="loader-circle"></div>
                      <div className="loader-circle"></div>
                    </div>
                  ) : (
                    <>
                      <FiSend className="send-icon" />
                      <span>Send Message</span>
                      <div className="send-arrow"></div>
                    </>
                  )}
                </motion.button>

                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div 
                      className="status-message success-message"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <div className="message-icon">🎉</div>
                      <div>
                        <h4>Message Sent!</h4>
                        <p>I'll get back to you within 24 hours.</p>
                      </div>
                    </motion.div>
                  )}
                  {submitStatus === 'error' && (
                    <motion.div 
                      className="status-message error-message"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <div className="message-icon">⚠️</div>
                      <div>
                        <h4>Oops! Error</h4>
                        <p>Please try again or contact me directly.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>

          <motion.div 
            className="contact-info-section"
            variants={itemVariants}
          >
            <motion.div 
              className="info-card"
              whileHover={cardHover}
            >
              <div className="info-card-header">
                <h2 className="info-title">
                  <span className="info-title-icon">📇</span>
                  Contact Details
                </h2>
                <p className="info-subtitle">
                  Reach out through any of these channels
                </p>
              </div>

              <div className="contact-methods-grid">
                {contactMethods.map((method, index) => (
                  <motion.div 
                    key={index}
                    className="contact-method-card"
                    whileHover={{
                      y: -5,
                      boxShadow: "0 10px 20px rgba(56, 189, 248, 0.2)"
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="method-icon-wrapper">
                      <motion.div
                        whileHover={{ rotate: 10 }}
                        transition={{ type: "spring" }}
                      >
                        {method.icon}
                      </motion.div>
                    </div>
                    <div className="method-content">
                      <h3 className="method-title">{method.title}</h3>
                      {method.link ? (
                        <a 
                          href={method.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="method-value"
                        >
                          {method.value}
                          <span className="link-arrow">→</span>
                        </a>
                      ) : (
                        <span className="method-value">{method.value}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                className="availability-status"
                whileHover={{ scale: 1.02 }}
              >
                <div className="status-indicator"></div>
                <span>Available for new opportunities</span>
                <div className="status-pulse"></div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.section>
      </div>
    </motion.main>
  );
};

export default Contact;