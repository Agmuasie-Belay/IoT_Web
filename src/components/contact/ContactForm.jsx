import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, User, Mail, Phone, Users, Tag, MessageSquare, Loader2 } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', category: 'student', subject: '', message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleBlur = (field) => setTouched(prev => ({ ...prev, [field]: true }));

  const validate = (field, value) => {
    const rules = {
      name: () => value.trim().length < 2 ? 'Name must be at least 2 characters' : '',
      email: () => {
        if (!value.trim()) return 'Email is required';
        return !/\S+@\S+\.\S+/.test(value) ? 'Enter a valid email' : '';
      },
      subject: () => value.trim().length < 3 ? 'Subject must be at least 3 characters' : '',
      message: () => value.trim().length < 10 ? 'Message must be at least 10 characters' : ''
    };
    return rules[field] ? rules[field]() : '';
  };

  const getError = (field) => touched[field] ? validate(field, formData[field]) : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fields = ['name', 'email', 'subject', 'message'];
    const errors = fields.map(f => validate(f, formData[f])).filter(Boolean);
    
    if (errors.length > 0) {
      setError(errors[0]);
      setTouched(Object.fromEntries(fields.map(f => [f, true])));
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', category: 'student', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 4000);
    } catch {
      setError('Failed to send. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg border border-green-100 p-8 md:p-12 text-center">
        <div className="w-20 h-20 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-white" size={40} />
        </div>
        <h3 className="text-2xl font-bold text-[#003366] mb-2">Message Sent!</h3>
        <p className="text-gray-600">We'll get back to you within 24 hours.</p>
      </div>
    );
  }

  const Field = ({ name, label, type = 'text', placeholder, icon: Icon, required, rows }) => {
    const error = getError(name);
    const isValid = touched[name] && !error && formData[name];
    const isInvalid = touched[name] && error;

    return (
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">{label} {required && <span className="text-red-500">*</span>}</label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <Icon size={18} className={isInvalid ? 'text-red-400' : isValid ? 'text-[#0F4C81]' : 'text-gray-400'} />
          </div>
          {type === 'textarea' ? (
            <textarea name={name} value={formData[name]} onChange={handleChange} onBlur={() => handleBlur(name)} rows={rows || 5}
              className={`w-full pl-11 pr-4 py-3.5 border-2 rounded-xl focus:outline-none transition resize-none ${
                isInvalid ? 'border-red-300 bg-red-50' : isValid ? 'border-green-400 bg-green-50' : 'border-gray-200 hover:border-[#0F4C81] focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81] focus:ring-offset-2'
              }`} placeholder={placeholder} />
          ) : (
            <input type={type} name={name} value={formData[name]} onChange={handleChange} onBlur={() => handleBlur(name)}
              className={`w-full pl-11 pr-4 py-3.5 border-2 rounded-xl focus:outline-none transition ${
                isInvalid ? 'border-red-300 bg-red-50' : isValid ? 'border-green-400 bg-green-50' : 'border-gray-200 hover:border-[#0F4C81] focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81] focus:ring-offset-2'
              }`} placeholder={placeholder} />
          )}
        </div>
        {error && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={12} />{error}</p>}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
      <div className="bg-[#0F4C81] px-6 md:px-8 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center"><MessageSquare className="text-white" size={20} /></div>
          <div><h3 className="text-white font-bold text-lg">Send Us a Message</h3><p className="text-blue-200 text-sm">We'll respond within 24 hours</p></div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={18} />
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field name="name" label="Full Name" icon={User} required placeholder="Enter your full name" />
          <Field name="email" label="Email Address" icon={Mail} required type="email" placeholder="Enter your email" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field name="phone" label="Phone Number" icon={Phone} placeholder="Enter your phone number" />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">I am a <span className="text-red-500">*</span></label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <select name="category" value={formData.category} onChange={handleChange}
                className="w-full pl-11 pr-10 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81] focus:ring-offset-2 transition appearance-none bg-white hover:border-[#0F4C81]">
                <option value="student">Student</option><option value="visitor">Visitor</option>
                <option value="partner">Industry Partner</option><option value="researcher">Researcher</option><option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        <Field name="subject" label="Subject" icon={Tag} required placeholder="What is this regarding?" />
        <Field name="message" label="Message" icon={MessageSquare} required type="textarea" rows={5} placeholder="Tell us how we can help you..." />

        <button type="submit" disabled={isSubmitting}
          className="w-full bg-[#0F4C81] text-white py-4 px-6 rounded-xl hover:bg-[#0F3D6B] transition font-semibold flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
          {isSubmitting ? <><Loader2 className="animate-spin" size={20} /> Sending...</> : <><Send size={20} /> Send Message</>}
        </button>

        <p className="text-center text-xs text-gray-400">By submitting, you agree to our privacy policy.</p>
      </form>
    </div>
  );
}