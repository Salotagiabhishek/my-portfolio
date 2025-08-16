import React, { useState } from "react";
import { FiMail, FiLinkedin, FiGithub, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { motion } from "framer-motion";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Using FormSubmit.co service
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
      icon: <FiPhone className="contact-icon" />,
      title: "Phone",
      value: "+91 7204432169"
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.main 
      className="contact-main"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="contact-container">
        <motion.div 
          className="contact-header"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="contact-title">
            <span className="title-highlight">Let's Connect</span>
            <span className="title-decoration"></span>
          </h1>
          <p className="contact-subtitle">
            Have a project in mind or want to collaborate? I'm currently available for freelance work and full-time positions.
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
          >
            <div className="form-wrapper">
              <h2 className="form-title">
                <span className="form-title-icon">✍️</span>
                Send me a message
              </h2>
              
              <form className="contact-form" onSubmit={handleSubmit}>
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value="https://yourportfolio.com/thank-you" />
                
                <div className="form-group">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder=" "
                    required
                    className="form-input"
                  />
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <div className="input-underline"></div>
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder=" "
                    required
                    className="form-input"
                  />
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <div className="input-underline"></div>
                </div>

                <div className="form-group">
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder=" "
                    required
                    className="form-textarea"
                  ></textarea>
                  <label htmlFor="message" className="form-label">Your Message</label>
                  <div className="input-underline"></div>
                </div>

                <motion.button 
                  type="submit" 
                  className="submit-btn" 
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <span className="spinner"></span>
                  ) : (
                    <>
                      <FiSend className="send-icon" />
                      Send Message
                    </>
                  )}
                </motion.button>

                {submitStatus === 'success' && (
                  <motion.div 
                    className="success-message"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    🎉 Thanks for your message! I'll get back to you soon.
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div 
                    className="error-message"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    ❌ Error sending message. Please try again or email me directly.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>

          <motion.div 
            className="contact-info-section"
            variants={itemVariants}
          >
            <div className="info-card">
              <div className="info-card-header">
                <h2 className="info-title">
                  <span className="info-title-icon">📬</span>
                  Contact Information
                </h2>
                <p className="info-subtitle">
                  Feel free to reach out through any of these channels
                </p>
              </div>

              <div className="contact-methods-grid">
                {contactMethods.map((method, index) => (
                  <motion.div 
                    key={index}
                    className="contact-method-card"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="method-icon-wrapper">
                      {method.icon}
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
                        </a>
                      ) : (
                        <span className="method-value">{method.value}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="availability-status">
                <div className="status-indicator"></div>
                <span>Currently available for new opportunities</span>
              </div>
            </div>
          </motion.div>
        </motion.section>
      </div>
    </motion.main>
  );
};

export default Contact;