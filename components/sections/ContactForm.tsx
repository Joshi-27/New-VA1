'use client';

import React, { useState } from 'react';
import { CheckCircle2, UploadCloud, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { trackEvent } from '@/lib/analytics';
import styles from './ContactForm.module.css';

interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  fileName?: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: 'video-editing',
    budget: '$15k - $35k',
    timeline: 'Within 30 Days',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const validate = () => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!form.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please provide a valid business email';
    }
    if (!form.message.trim()) errs.message = 'Please provide brief details on your project';
    return errs;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsSubmitting(true);
    trackEvent('contact_form_submit', { service: form.service, budget: form.budget });

    // Simulate reliable asynchronous API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className={styles.formContainer}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>
            <CheckCircle2 size={36} />
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800 }}>
            Message Received Successfully.
          </h3>
          <p style={{ maxWidth: '480px', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
            Thank you, {form.name}. Our executive creative and growth lead will review your project brief and respond within 24 business hours.
          </p>
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              setIsSubmitted(false);
              setForm({
                name: '',
                email: '',
                company: '',
                phone: '',
                service: 'video-editing',
                budget: '$15k - $35k',
                timeline: 'Within 30 Days',
                message: ''
              });
              setFileName(null);
            }}
          >
            Submit Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.formContainer}>
      <form onSubmit={handleSubmit} noValidate onFocus={() => trackEvent('contact_form_start')}>
        <div className={styles.formGrid}>
          {/* Name */}
          <div className={styles.fieldGroup}>
            <label htmlFor="name" className={styles.label}>
              Your Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Eleanor Vance"
              className={styles.input}
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className={styles.errorText}>{errors.name}</span>}
          </div>

          {/* Email */}
          <div className={styles.fieldGroup}>
            <label htmlFor="email" className={styles.label}>
              Work Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="eleanor@company.com"
              className={styles.input}
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className={styles.errorText}>{errors.email}</span>}
          </div>

          {/* Company */}
          <div className={styles.fieldGroup}>
            <label htmlFor="company" className={styles.label}>
              Brand or Studio
            </label>
            <input
              id="company"
              name="company"
              type="text"
              value={form.company}
              onChange={handleChange}
              placeholder="Company or Studio Name"
              className={styles.input}
            />
          </div>

          {/* Phone */}
          <div className={styles.fieldGroup}>
            <label htmlFor="phone" className={styles.label}>
              Phone Number (Optional)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
              className={styles.input}
            />
          </div>

          {/* Service Selector */}
          <div className={styles.fieldGroup}>
            <label htmlFor="service" className={styles.label}>
              Primary Discipline *
            </label>
            <select
              id="service"
              name="service"
              value={form.service}
              onChange={handleChange}
              className={styles.select}
            >
              <option value="video-editing">01 Video Editing &amp; Motion Design</option>
              <option value="image-editing">02 Commercial Image Editing &amp; Retouching</option>
              <option value="wedding-photo-editing">03 Editorial Wedding Photo Editing</option>
              <option value="content-creation">04 Creative Content Strategy &amp; Production</option>
              <option value="seo">05 Technical &amp; Strategic SEO Architecture</option>
              <option value="digital-marketing">06 Performance Paid Media &amp; CRO</option>
              <option value="integrated-retainer">Integrated Creative + Growth Retainer</option>
            </select>
          </div>

          {/* Budget Range */}
          <div className={styles.fieldGroup}>
            <label htmlFor="budget" className={styles.label}>
              Estimated Investment Tier
            </label>
            <select
              id="budget"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              className={styles.select}
            >
              <option value="$5k - $15k">$5,000 – $15,000</option>
              <option value="$15k - $35k">$15,000 – $35,000</option>
              <option value="$35k - $75k">$35,000 – $75,000</option>
              <option value="$75k+">$75,000+</option>
            </select>
          </div>

          {/* Timeline */}
          <div className={styles.fullWidth}>
            <div className={styles.fieldGroup}>
              <label htmlFor="timeline" className={styles.label}>
                Desired Timeline / Start Date
              </label>
              <select
                id="timeline"
                name="timeline"
                value={form.timeline}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="Immediate / Rush">Immediate / Urgent Rush</option>
                <option value="Within 30 Days">Within 30 Days</option>
                <option value="Next Quarter">Next Quarter</option>
                <option value="Exploring Feasibility">Exploring Feasibility</option>
              </select>
            </div>
          </div>

          {/* Message / Details */}
          <div className={styles.fullWidth}>
            <div className={styles.fieldGroup}>
              <label htmlFor="message" className={styles.label}>
                Project Overview &amp; Goals *
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Describe your creative vision, challenge, footage volume, or target commercial milestones..."
                className={styles.textarea}
                aria-invalid={!!errors.message}
              />
              {errors.message && <span className={styles.errorText}>{errors.message}</span>}
            </div>
          </div>

          {/* File Attachment Dropzone Simulation */}
          <div className={styles.fullWidth}>
            <label className={styles.label}>Brief, Lookbook, or Raw Sample Attachment</label>
            <label className={styles.dropzone}>
              <input
                type="file"
                style={{ display: 'none' }}
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.zip,.jpg,.png,.mov,.mp4"
              />
              <UploadCloud size={28} color="var(--color-forest)" />
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                {fileName ? `Attached: ${fileName}` : 'Click to attach brief or drag files here'}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                PDF, Lookbooks, ZIP, Video Samples up to 100MB
              </div>
            </label>
          </div>

          {/* Submit Button */}
          <div className={styles.fullWidth} style={{ marginTop: 'var(--space-4)' }}>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              showArrow
              disabled={isSubmitting}
              style={{ width: '100%' }}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Transmitting Brief...
                </>
              ) : (
                'Transmit Project Brief'
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
