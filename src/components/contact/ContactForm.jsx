import React, { useState, useEffect } from 'react';
import { 
  Send, 
  CheckCircle, 
  AlertCircle, 
  User, 
  Mail, 
  Phone, 
  Users, 
  Tag,
  MessageSquare,
  Loader2,
  ArrowRight,
  Sparkles,
  Shield,
  Clock
} from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'student',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const [touchedFields, setTouchedFields] = useState({});

  // Auto-dismiss success message after 5 seconds
  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        setIsSubmitted(false);
        resetForm();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    // Mark field as touched on change
    setTouchedFields(prev => ({ ...prev, [name]: true }));
  };

  const handleBlur = (fieldName) => {
    setTouchedFields(prev => ({ ...prev, [fieldName]: true }));
  };

  const validateField = (fieldName, value) => {
    const validations = {
      name: () => value.trim().length < 2 ? 'Name must be at least 2 characters' : '',
      email: () => {
        if (!value.trim()) return 'Email is required';
        return !/\S+@\S+\.\S+/.test(value) ? 'Please enter a valid email address' : '';
      },
      subject: () => value.trim().length < 3 ? 'Subject must be at least 3 characters' : '',
      message: () => value.trim().length < 10 ? 'Message must be at least 10 characters' : ''
    };
    return validations[fieldName] ? validations[fieldName]() : '';
  };

  const getFieldError = (fieldName) => {
    if (!touchedFields[fieldName]) return '';
    return validateField(fieldName, formData[fieldName]);
  };

  const validateForm = () => {
    const errors = [];
    ['name', 'email', 'subject', 'message'].forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) errors.push(error);
      setTouchedFields(prev => ({ ...prev, [field]: true }));
    });
    return errors.length > 0 ? errors[0] : '';
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      category: 'student',
      subject: '',
      message: ''
    });
    setTouchedFields({});
    setFocusedField(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      // Scroll to error
      const errorElement = document.getElementById('form-error');
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);
    setError('');
    
    try {
      // Simulate API call - Replace with actual API endpoint
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsSubmitted(true);
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFieldValid = (fieldName) => {
    if (!touchedFields[fieldName]) return true;
    return !validateField(fieldName, formData[fieldName]);
  };

  if (isSubmitted) {
    return (
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-xl border border-green-100 p-8 md:p-12 text-center animate-fade-in">
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mb-6 animate-bounce">
              <CheckCircle className="text-white" size={48} />
            </div>
            <div className="absolute -top-2 -right-2 animate-ping">
              <Sparkles className="text-yellow-400" size={20} />
            </div>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-[#003366] mb-3">
            Message Sent Successfully!
          </h3>
          <p className="text-gray-600 text-lg max-w-md mx-auto">
            Thank you for reaching out. Our team will get back to you within 24 hours.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
            <Clock size={16} />
            <span>This window will close automatically</span>
          </div>
        </div>
      </div>
    );
  }

  const categories = [
    { value: 'student', label: '🎓 Student', icon: Users },
    { value: 'visitor', label: '👤 Visitor', icon: User },
    { value: 'partner', label: '🤝 Industry Partner', icon: Users },
    { value: 'researcher', label: '🔬 Researcher', icon: Users },
    { value: 'other', label: '📌 Other', icon: Users }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Form Header */}
      <div className="bg-gradient-to-r from-[#003366] to-[#1a4a7a] px-6 md:px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <MessageSquare className="text-white" size={24} />
          </div>
          <div>
            <h3 className="text-white text-xl font-bold">Send Us a Message</h3>
            <p className="text-blue-200 text-sm">We'll respond within 24 hours</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
        {/* Error Message */}
        {error && (
          <div id="form-error" className="bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-start gap-3 animate-shake">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertCircle className="text-red-500" size={18} />
            </div>
            <div>
              <p className="text-red-700 font-medium text-sm">Please fix the following error:</p>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Name Field */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className={`relative transition-all duration-200 ${
              focusedField === 'name' ? 'ring-2 ring-[#003366] ring-offset-2 rounded-xl' : ''
            }`}>
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <User className={`transition-colors duration-200 ${
                  isFieldValid('name') ? 'text-[#003366]' : 'text-red-400'
                }`} size={18} />
              </div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => {
                  setFocusedField(null);
                  handleBlur('name');
                }}
                className={`w-full pl-11 pr-4 py-3.5 border-2 rounded-xl focus:outline-none transition-all duration-200 ${
                  getFieldError('name') 
                    ? 'border-red-300 bg-red-50 hover:border-red-400' 
                    : isFieldValid('name') && touchedFields.name
                    ? 'border-green-400 bg-green-50'
                    : 'border-gray-200 hover:border-[#003366]'
                }`}
                placeholder="Enter your full name"
              />
            </div>
            {getFieldError('name') && (
              <p className="text-red-500 text-xs flex items-center gap-1 mt-1">
                <AlertCircle size={12} />
                {getFieldError('name')}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className={`relative transition-all duration-200 ${
              focusedField === 'email' ? 'ring-2 ring-[#003366] ring-offset-2 rounded-xl' : ''
            }`}>
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <Mail className={`transition-colors duration-200 ${
                  isFieldValid('email') ? 'text-[#003366]' : 'text-red-400'
                }`} size={18} />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => {
                  setFocusedField(null);
                  handleBlur('email');
                }}
                className={`w-full pl-11 pr-4 py-3.5 border-2 rounded-xl focus:outline-none transition-all duration-200 ${
                  getFieldError('email') 
                    ? 'border-red-300 bg-red-50 hover:border-red-400' 
                    : isFieldValid('email') && touchedFields.email
                    ? 'border-green-400 bg-green-50'
                    : 'border-gray-200 hover:border-[#003366]'
                }`}
                placeholder="Enter your email address"
              />
            </div>
            {getFieldError('email') && (
              <p className="text-red-500 text-xs flex items-center gap-1 mt-1">
                <AlertCircle size={12} />
                {getFieldError('email')}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Phone Field */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <Phone className="text-gray-400" size={18} />
              </div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366] focus:ring-offset-2 transition-all duration-200 hover:border-[#003366]"
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          {/* Category Field */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              I am a <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <Users className="text-gray-400" size={18} />
              </div>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full pl-11 pr-10 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366] focus:ring-offset-2 transition-all duration-200 hover:border-[#003366] appearance-none bg-white"
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Subject Field */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">
            Subject <span className="text-red-500">*</span>
          </label>
          <div className={`relative transition-all duration-200 ${
            focusedField === 'subject' ? 'ring-2 ring-[#003366] ring-offset-2 rounded-xl' : ''
          }`}>
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <Tag className={`transition-colors duration-200 ${
                isFieldValid('subject') ? 'text-[#003366]' : 'text-red-400'
              }`} size={18} />
            </div>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              onFocus={() => setFocusedField('subject')}
              onBlur={() => {
                setFocusedField(null);
                handleBlur('subject');
              }}
              className={`w-full pl-11 pr-4 py-3.5 border-2 rounded-xl focus:outline-none transition-all duration-200 ${
                getFieldError('subject') 
                  ? 'border-red-300 bg-red-50 hover:border-red-400' 
                  : isFieldValid('subject') && touchedFields.subject
                  ? 'border-green-400 bg-green-50'
                  : 'border-gray-200 hover:border-[#003366]'
              }`}
              placeholder="What is this regarding?"
            />
          </div>
          {getFieldError('subject') && (
            <p className="text-red-500 text-xs flex items-center gap-1 mt-1">
              <AlertCircle size={12} />
              {getFieldError('subject')}
            </p>
          )}
        </div>

        {/* Message Field */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">
            Message <span className="text-red-500">*</span>
          </label>
          <div className={`relative transition-all duration-200 ${
            focusedField === 'message' ? 'ring-2 ring-[#003366] ring-offset-2 rounded-xl' : ''
          }`}>
            <div className="absolute left-4 top-4">
              <MessageSquare className={`transition-colors duration-200 ${
                isFieldValid('message') ? 'text-[#003366]' : 'text-red-400'
              }`} size={18} />
            </div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              onFocus={() => setFocusedField('message')}
              onBlur={() => {
                setFocusedField(null);
                handleBlur('message');
              }}
              rows="5"
              className={`w-full pl-11 pr-4 py-3.5 border-2 rounded-xl focus:outline-none transition-all duration-200 resize-none ${
                getFieldError('message') 
                  ? 'border-red-300 bg-red-50 hover:border-red-400' 
                  : isFieldValid('message') && touchedFields.message
                  ? 'border-green-400 bg-green-50'
                  : 'border-gray-200 hover:border-[#003366]'
              }`}
              placeholder="Tell us how we can help you..."
            />
          </div>
          <div className="flex justify-between items-center">
            {getFieldError('message') ? (
              <p className="text-red-500 text-xs flex items-center gap-1">
                <AlertCircle size={12} />
                {getFieldError('message')}
              </p>
            ) : (
              <p className="text-gray-400 text-xs">
                {formData.message.length}/500 characters
              </p>
            )}
            <p className="text-xs text-gray-400">
              {formData.message.length >= 10 ? '✅ Good length' : 'Minimum 10 characters'}
            </p>
          </div>
        </div>

        {/* Security & Trust Badges */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Shield size={14} className="text-green-500" />
            <span>Your information is secure</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Clock size={14} className="text-blue-500" />
            <span>Response within 24h</span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="relative w-full bg-gradient-to-r from-[#003366] to-[#1a4a7a] text-white py-4 px-6 rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group overflow-hidden"
        >
          {/* Animated background */}
          <span className="absolute inset-0 bg-gradient-to-r from-[#002244] to-[#003366] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span className="relative z-10">Sending Message...</span>
            </>
          ) : (
            <>
              <Send size={20} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
              <span className="relative z-10 font-semibold">Send Message</span>
              <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>

        {/* Character counter */}
        <p className="text-center text-xs text-gray-400">
          By submitting this form, you agree to our privacy policy and terms of service.
        </p>
      </form>
    </div>
  );
}