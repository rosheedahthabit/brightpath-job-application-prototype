import React, { useEffect, useRef, useState } from 'react';

const steps = [
  'Personal information',
  'Education',
  'Work experience',
  'Skills and documents',
  'Additional information',
  'Review and submit',
];

const initialForm = {
  fullName: '', email: '', phone: '', location: '',
  qualification: '', institution: '', fieldOfStudy: '', graduationYear: '',
  hasExperience: '', jobTitle: '', company: '', startDate: '', endDate: '', responsibilities: '',
  skills: [], seoExperience: '', writingSample: null,
  uploadError: '',
  availability: '', employmentType: '', workplace: '', additionalInfo: '',
  confirmation: false,
};

const skillOptions = [
  'Content writing', 'Online research', 'Proofreading and editing', 'Basic SEO',
  'Microsoft Word', 'Google Docs', 'Social media content creation', 'Other',
];

const jobDescription = [
  'BrightPath Digital is a fictional digital communications company that helps businesses connect with their audiences through clear, engaging, and informative online content.',
  'Our team works across different industries to create useful digital experiences and communicate ideas effectively.',
  'We are looking for a Junior Content Writer to join our growing content team.',
];

function withBasePath(url) {
  return `${import.meta.env.BASE_URL}${url.replace(/^\/+/, '')}`;
}

function getRoutePath() {
  const basePath = import.meta.env.BASE_URL;
  const pathname = window.location.pathname;
  if (basePath === '/') return pathname || '/';
  if (!pathname.startsWith(basePath)) return '/';
  return `/${pathname.slice(basePath.length)}` || '/';
}

function navigateTo(url) {
  window.history.pushState({}, '', withBasePath(url));
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function Link({ href, children, className = '', ...props }) {
  return <a className={className} href={withBasePath(href)} onClick={(event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigateTo(href);
  }} {...props}>{children}</a>;
}

function Header({ page }) {
  return <header className="site-header">
    <div className="header-inner">
      <Link href="/" className="brand" aria-label="BrightPath Digital home">
        <span className="brand-mark" aria-hidden="true">B</span>
        <span>BrightPath <span className="brand-light">Digital</span></span>
      </Link>
      <nav className="top-nav" aria-label="Main navigation">
        <Link href="/job" aria-current={page === 'job' ? 'page' : undefined}>Job details</Link>
        <Link href="/profile" aria-current={page === 'profile' ? 'page' : undefined}>Applicant profile</Link>
      </nav>
    </div>
  </header>;
}

function PageShell({ page, children }) {
  return <>
    <Header page={page} />
    <main className="page-shell">{children}</main>
    <footer className="site-footer">
      <div className="footer-inner">
        <span>BrightPath Digital · Fictional research prototype</span>
        <span>This is not a real recruitment website.</span>
      </div>
    </footer>
  </>;
}

function Button({ children, variant = 'primary', className = '', ...props }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{children}</button>;
}

function PageHeading({ eyebrow, title, children }) {
  return <div className="page-heading">
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h1>{title}</h1>
    {children && <div className="heading-copy">{children}</div>}
  </div>;
}

function InstructionsPage({ onStart }) {
  return <PageShell page="home">
    <div className="content-narrow">
      <PageHeading eyebrow="Participant instructions" title="Your application task">
        <p>You are applying for the Junior Content Writer position at BrightPath Digital.</p>
      </PageHeading>
      <section className="card task-card" aria-labelledby="task-heading">
        <h2 id="task-heading">What to do</h2>
        <p>Please imagine that you are John Doe. Use the job advertisement and applicant profile provided to complete the online application.</p>
        <p>You may refer to the documents whenever you need them.</p>
        <p>Please complete the application as you normally would. There are no time limits, and you may ask for clarification if you do not understand an instruction.</p>
        <p>When you have finished, review your answers and submit the application.</p>
        <div className="resource-links">
          <Link className="resource-link" href="/job"><span className="resource-label">View job advertisement</span><span aria-hidden="true">→</span></Link>
          <Link className="resource-link" href="/profile"><span className="resource-label">View applicant profile</span><span aria-hidden="true">→</span></Link>
        </div>
        <div className="task-action"><Button onClick={onStart}>Start application</Button></div>
      </section>
      <p className="privacy-note">This is a fictional application. Your answers stay in this browser session and are not sent anywhere.</p>
    </div>
  </PageShell>;
}

function JobPage() {
  return <PageShell page="job">
    <div className="content-wide">
      <div className="job-title-row">
        <div>
          <p className="eyebrow">Job advertisement · Fictional company</p>
          <h1>Junior Content Writer</h1>
          <p className="job-meta">Siegen, Germany <span>·</span> Full-time <span>·</span> Hybrid</p>
        </div>
        <Button onClick={() => navigateTo('/application')}>Apply now</Button>
      </div>
      <div className="job-layout">
        <article className="card job-copy">
          <section><h2>About BrightPath Digital</h2>{jobDescription.map((p) => <p key={p}>{p}</p>)}</section>
          <section><h2>The role</h2><p>As a Junior Content Writer, you will help create engaging written content for our website, blog, and social media platforms.</p><p>You will work closely with the content and marketing teams to research topics, develop ideas, and produce clear and well-structured content for different audiences.</p><p>This is an opportunity for someone who enjoys writing, learning new things, and communicating ideas.</p></section>
          <section><h2>What you’ll do</h2><ul><li>Write articles, blog posts, and website content on different topics.</li><li>Research information and develop ideas for new content.</li><li>Edit and proofread written materials to ensure clarity and accuracy.</li><li>Help improve existing content for search engine visibility (SEO).</li><li>Work with team members to plan and organise content projects.</li><li>Adapt writing style to suit different audiences and platforms.</li></ul></section>
          <section><h2>Requirements</h2><ul><li>Good written communication skills in English.</li><li>An interest in writing, research, and digital communication.</li><li>Ability to organise information and communicate ideas clearly.</li><li>Basic understanding of social media and online content.</li><li>Familiarity with Microsoft Word or Google Docs.</li><li>Previous writing experience or a portfolio of writing samples is an advantage, but not essential.</li></ul></section>
          <section><h2>What we offer</h2><ul><li>Flexible working arrangements.</li><li>Supportive and collaborative working environment.</li><li>Opportunities to develop writing and research skills.</li><li>Training and professional development opportunities.</li></ul></section>
          <section><h2>How to apply</h2><p>Interested candidates are invited to submit their CV and a short writing sample through our online application form.</p><p>BrightPath Digital is committed to providing equal opportunities to applicants from different backgrounds.</p></section>
        </article>
        <aside className="card job-facts" aria-label="Job summary"><h2>Job summary</h2><dl><div><dt>Position</dt><dd>Junior Content Writer</dd></div><div><dt>Location</dt><dd>Siegen, Germany</dd></div><div><dt>Employment</dt><dd>Full-time</dd></div><div><dt>Workplace</dt><dd>Hybrid</dd></div></dl><Button className="full-width" onClick={() => navigateTo('/application')}>Apply now</Button></aside>
      </div>
    </div>
  </PageShell>;
}

function ProfilePage() {
  return <PageShell page="profile">
    <div className="content-wide">
      <PageHeading eyebrow="Participant reference" title="Applicant profile">
        <p>Use this fictional profile to complete the application. You can return to this page at any time.</p>
      </PageHeading>
      <div className="profile-grid">
        <section className="card profile-card"><h2>Contact details</h2><dl className="profile-list"><div><dt>Name</dt><dd>John Doe</dd></div><div><dt>Email</dt><dd><a href="mailto:john.doe@example.com">john.doe@example.com</a></dd></div><div><dt>Phone</dt><dd>+49 151 2345 6789</dd></div><div><dt>Location</dt><dd>Siegen, Germany</dd></div></dl></section>
        <section className="card profile-card"><h2>Education</h2><dl className="profile-list"><div><dt>Qualification</dt><dd>Bachelor’s degree</dd></div><div><dt>Institution</dt><dd>Westbridge University</dd></div><div><dt>Field of study</dt><dd>Media and Communication</dd></div><div><dt>Graduation year</dt><dd>2025</dd></div></dl></section>
        <section className="card profile-card"><h2>Work experience</h2><dl className="profile-list"><div><dt>Role</dt><dd>Content Intern</dd></div><div><dt>Company</dt><dd>MediaPoint</dd></div><div><dt>Dates</dt><dd>March 2025 – August 2025</dd></div><div><dt>Responsibilities</dt><dd>Assisted with writing blog posts and website content, researched topics for online articles, and proofread and edited written materials.</dd></div></dl></section>
        <section className="card profile-card"><h2>Skills</h2><ul className="tag-list">{skillOptions.slice(0, 7).map((skill) => <li key={skill}>{skill}</li>)}</ul></section>
        <section className="card profile-card"><h2>Additional information</h2><dl className="profile-list"><div><dt>Employment preference</dt><dd>Full-time</dd></div><div><dt>Workplace arrangement</dt><dd>Hybrid</dd></div><div><dt>Availability</dt><dd>Immediately</dd></div></dl></section>
        <section className="card profile-card"><h2>Writing sample</h2><p>A fictional sample document for the application upload task.</p><a className="download-link" href={withBasePath('/Writing_Sample_John_Doe.docx')} download>Download Writing_Sample_John_Doe.docx</a><p className="field-help">Select the downloaded file in the application’s upload field.</p></section>
      </div>
      <div className="page-bottom-action"><Button onClick={() => navigateTo('/application')}>Start application</Button></div>
    </div>
  </PageShell>;
}

function FormError({ id, children }) {
  if (!children) return null;
  return <p className="field-error" id={id} role="alert" aria-live="assertive"><span aria-hidden="true">!</span>{children}</p>;
}

function TextField({ label, name, value, onChange, error, required = false, type = 'text', help, multiline = false, ...props }) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const common = { id, name, value, onChange, 'aria-invalid': Boolean(error), 'aria-describedby': [help ? `${id}-help` : '', error ? errorId : ''].filter(Boolean).join(' ') || undefined, 'data-focus-key': name, required, ...props };
  return <div className="field">
    <label htmlFor={id}>{label}{required && <span className="required-marker">Required</span>}</label>
    {help && <p className="field-help" id={`${id}-help`}>{help}</p>}
    {multiline ? <textarea {...common} rows="4" /> : <input {...common} type={type} />}
    <FormError id={errorId}>{error}</FormError>
  </div>;
}

function SelectField({ label, name, value, onChange, options, error, help, required = true }) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  return <div className="field">
    <label htmlFor={id}>{label}{required && <span className="required-marker">Required</span>}</label>
    {help && <p className="field-help" id={`${id}-help`}>{help}</p>}
    <select id={id} name={name} value={value} onChange={onChange} required={required} aria-invalid={Boolean(error)} aria-describedby={[help ? `${id}-help` : '', error ? errorId : ''].filter(Boolean).join(' ') || undefined} data-focus-key={name}>
      <option value="">Select an option</option>
      {options.map((option) => <option value={option} key={option}>{option}</option>)}
    </select>
    <FormError id={errorId}>{error}</FormError>
  </div>;
}

function YesNoField({ label, name, value, onChange, error }) {
  const errorId = `field-${name}-error`;
  return <fieldset className="field choice-field" data-focus-group={name}>
    <legend>{label}<span className="required-marker">Required</span></legend>
    <div className="radio-row">
      {['Yes', 'No'].map((option) => <label className="radio-option" key={option}><input type="radio" name={name} value={option.toLowerCase()} checked={value === option.toLowerCase()} onChange={onChange} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} data-focus-key={name} /><span>{option}</span></label>)}
    </div>
    <FormError id={errorId}>{error}</FormError>
  </fieldset>;
}

function Progress({ active }) {
  return <nav className="progress-nav" aria-label="Application progress">
    <ol>{steps.map((step, index) => <li key={step} className={`${index === active ? 'current' : ''} ${index < active ? 'complete' : ''}`} aria-current={index === active ? 'step' : undefined}>
      <span className="progress-number" aria-hidden="true">{index < active ? '✓' : index + 1}</span><span className="progress-label">{step}</span>
    </li>)}</ol>
    <p className="progress-count">Step {active + 1} of {steps.length}</p>
  </nav>;
}

function StepPersonal({ form, update, errors }) {
  return <>
    <PageHeading title="Personal information"><p>Please enter your contact details so we can identify and contact you about your application.</p></PageHeading>
    <div className="form-grid">
      <TextField label="Full name" name="fullName" value={form.fullName} onChange={update} error={errors.fullName} required autoComplete="name" />
      <TextField label="Email address" name="email" value={form.email} onChange={update} error={errors.email} required type="email" autoComplete="email" />
      <TextField label="Phone number" name="phone" value={form.phone} onChange={update} error={errors.phone} required type="tel" autoComplete="tel" />
      <TextField label="City and country of residence" name="location" value={form.location} onChange={update} error={errors.location} required autoComplete="address-level2" />
    </div>
  </>;
}

function StepEducation({ form, update, errors }) {
  const years = Array.from({ length: 60 }, (_, i) => String(new Date().getFullYear() - i));
  return <>
    <PageHeading title="Education"><p>Tell us about your most recent educational qualification.</p></PageHeading>
    <div className="form-grid">
      <SelectField label="Highest completed qualification" name="qualification" value={form.qualification} onChange={update} error={errors.qualification} options={['High school diploma', 'Vocational qualification', "Bachelor's degree", "Master's degree", 'Doctoral degree', 'Other']} />
      <TextField label="Name of institution" name="institution" value={form.institution} onChange={update} error={errors.institution} required />
      <TextField label="Field of study" name="fieldOfStudy" value={form.fieldOfStudy} onChange={update} error={errors.fieldOfStudy} required />
      <SelectField label="Year of graduation" name="graduationYear" value={form.graduationYear} onChange={update} error={errors.graduationYear} options={years} />
    </div>
  </>;
}

function StepExperience({ form, update, errors }) {
  return <>
    <PageHeading title="Work experience"><p>Provide details about your most recent relevant work experience. If you have no previous work experience, select the option below.</p></PageHeading>
    <YesNoField label="Do you have previous work experience?" name="hasExperience" value={form.hasExperience} onChange={update} error={errors.hasExperience} />
    {form.hasExperience === 'yes' && <div className="form-grid experience-fields">
      <TextField label="Job title" name="jobTitle" value={form.jobTitle} onChange={update} error={errors.jobTitle} required />
      <TextField label="Company name" name="company" value={form.company} onChange={update} error={errors.company} required />
      <TextField label="Employment start date" name="startDate" value={form.startDate} onChange={update} error={errors.startDate} required type="date" />
      <TextField label="Employment end date" name="endDate" value={form.endDate} onChange={update} error={errors.endDate} required type="date" />
      <TextField label="Briefly describe your responsibilities" name="responsibilities" value={form.responsibilities} onChange={update} error={errors.responsibilities} required multiline />
    </div>}
    {form.hasExperience === 'no' && <p className="inline-note" role="status">The work experience details are not required when you select No.</p>}
  </>;
}

function StepSkills({ form, update, errors, fileInputRef }) {
  const handleSkills = (event) => {
    const { value, checked } = event.target;
    update({ target: { name: 'skills', value: checked ? [...form.skills, value] : form.skills.filter((skill) => skill !== value) } });
  };
  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const lower = file.name.toLowerCase();
    const isAllowed = lower.endsWith('.docx') || lower.endsWith('.pdf');
    if (!isAllowed) { update({ target: { name: 'writingSample', value: null, fileError: 'unsupported' } }); event.target.value = ''; return; }
    if (file.size > 5 * 1024 * 1024) { update({ target: { name: 'writingSample', value: null, fileError: 'large' } }); event.target.value = ''; return; }
    update({ target: { name: 'writingSample', value: { name: file.name, size: file.size, file }, fileError: null } });
  };
  const removeFile = () => { update({ target: { name: 'writingSample', value: null, fileError: null } }); if (fileInputRef.current) fileInputRef.current.value = ''; };
  return <>
    <PageHeading title="Skills and supporting documents"><p>Tell us about your relevant skills and upload a writing sample.</p></PageHeading>
    <fieldset className="field checkbox-field" data-focus-group="skills">
      <legend>Which skills do you have?<span className="required-marker">Required</span></legend>
      <p className="field-help">Select all that apply.</p>
      <div className="checkbox-grid">
        {skillOptions.map((skill) => <label className="checkbox-option" key={skill}><input type="checkbox" name="skills" value={skill} checked={form.skills.includes(skill)} onChange={handleSkills} aria-invalid={Boolean(errors.skills)} aria-describedby={errors.skills ? 'field-skills-error' : undefined} data-focus-key="skills" /><span>{skill}</span></label>)}
      </div>
      <FormError id="field-skills-error">{errors.skills}</FormError>
    </fieldset>
    <div className="stacked-fields">
      <YesNoField label="Do you have experience with SEO?" name="seoExperience" value={form.seoExperience} onChange={update} error={errors.seoExperience} />
      <div className="field upload-field">
        <label htmlFor="field-writingSample">Upload your writing sample<span className="required-marker">Required</span></label>
        <p className="field-help" id="field-writingSample-help">Accepted formats: DOCX or PDF. Maximum file size: 5 MB.</p>
        <input ref={fileInputRef} id="field-writingSample" name="writingSample" type="file" accept=".docx,.pdf,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={handleFile} aria-invalid={Boolean(errors.writingSample)} aria-describedby={`field-writingSample-help${errors.writingSample ? ' field-writingSample-error' : ''}`} data-focus-key="writingSample" />
        {form.writingSample && <div className="selected-file"><span><strong>Selected file</strong> {form.writingSample.name}</span><Button variant="text" type="button" onClick={removeFile}>Remove file</Button></div>}
        <FormError id="field-writingSample-error">{errors.writingSample}</FormError>
      </div>
    </div>
  </>;
}

function StepAdditional({ form, update, errors }) {
  return <>
    <PageHeading title="Additional information"><p>Please answer the following questions to complete your application.</p></PageHeading>
    <div className="form-grid">
      <SelectField label="When can you start?" name="availability" value={form.availability} onChange={update} error={errors.availability} options={['Immediately', 'Within two weeks', 'Within one month', 'More than one month']} />
      <SelectField label="What type of employment are you interested in?" name="employmentType" value={form.employmentType} onChange={update} error={errors.employmentType} options={['Full-time', 'Part-time', 'Internship', 'Temporary']} />
      <SelectField label="Which working arrangement do you prefer?" name="workplace" value={form.workplace} onChange={update} error={errors.workplace} options={['On-site', 'Hybrid', 'Remote']} />
      <TextField label="Is there anything else you would like us to know?" name="additionalInfo" value={form.additionalInfo} onChange={update} required={false} multiline help="Optional" />
    </div>
  </>;
}

function ReviewRow({ label, value }) {
  return <div className="review-row"><dt>{label}</dt><dd>{value || <span className="empty-value">Not provided</span>}</dd></div>;
}

function ReviewSection({ title, step, onEdit, children }) {
  return <section className="review-section"><div className="review-section-heading"><h2>{title}</h2><Button variant="text" onClick={() => onEdit(step)}>Edit</Button></div><dl>{children}</dl></section>;
}

function ReviewPage({ form, errors, update, onEdit }) {
  return <>
    <PageHeading title="Review your application"><p>Please review your answers carefully before submitting your application. You can return to previous sections to make changes.</p></PageHeading>
    <div className="review-card">
      <ReviewSection title="Personal information" step={0} onEdit={onEdit}>
        <ReviewRow label="Full name" value={form.fullName} /><ReviewRow label="Email address" value={form.email} /><ReviewRow label="Phone number" value={form.phone} /><ReviewRow label="City and country" value={form.location} />
      </ReviewSection>
      <ReviewSection title="Education" step={1} onEdit={onEdit}>
        <ReviewRow label="Qualification" value={form.qualification} /><ReviewRow label="Institution" value={form.institution} /><ReviewRow label="Field of study" value={form.fieldOfStudy} /><ReviewRow label="Graduation year" value={form.graduationYear} />
      </ReviewSection>
      <ReviewSection title="Work experience" step={2} onEdit={onEdit}>
        <ReviewRow label="Previous experience" value={form.hasExperience ? form.hasExperience[0].toUpperCase() + form.hasExperience.slice(1) : ''} />
        {form.hasExperience === 'yes' && <><ReviewRow label="Job title" value={form.jobTitle} /><ReviewRow label="Company" value={form.company} /><ReviewRow label="Employment dates" value={form.startDate && form.endDate ? `${form.startDate} to ${form.endDate}` : ''} /><ReviewRow label="Responsibilities" value={form.responsibilities} /></>}
      </ReviewSection>
      <ReviewSection title="Skills and documents" step={3} onEdit={onEdit}>
        <ReviewRow label="Skills" value={form.skills.join(', ')} /><ReviewRow label="SEO experience" value={form.seoExperience ? form.seoExperience[0].toUpperCase() + form.seoExperience.slice(1) : ''} /><ReviewRow label="Writing sample" value={form.writingSample?.name} />
      </ReviewSection>
      <ReviewSection title="Additional information" step={4} onEdit={onEdit}>
        <ReviewRow label="Availability" value={form.availability} /><ReviewRow label="Employment type" value={form.employmentType} /><ReviewRow label="Working arrangement" value={form.workplace} /><ReviewRow label="Additional details" value={form.additionalInfo} />
      </ReviewSection>
    </div>
    <div className="confirmation-block">
      <label className="checkbox-option confirmation-option"><input type="checkbox" name="confirmation" checked={form.confirmation} onChange={update} aria-invalid={Boolean(errors.confirmation)} aria-describedby={errors.confirmation ? 'field-confirmation-error' : undefined} data-focus-key="confirmation" /><span>I confirm that the information provided in this application is accurate.<span className="required-marker">Required</span></span></label>
      <FormError id="field-confirmation-error">{errors.confirmation}</FormError>
    </div>
  </>;
}

function validateStep(step, form) {
  const errors = {};
  const required = (key) => { if (!String(form[key] ?? '').trim()) errors[key] = 'Please complete this field.'; };
  if (step === 0) {
    ['fullName', 'email', 'phone', 'location'].forEach(required);
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email address, for example name@example.com.';
  }
  if (step === 1) ['qualification', 'institution', 'fieldOfStudy', 'graduationYear'].forEach(required);
  if (step === 2) {
    required('hasExperience');
    if (form.hasExperience === 'yes') {
      ['jobTitle', 'company', 'startDate', 'endDate', 'responsibilities'].forEach(required);
      if (form.startDate && form.endDate && form.endDate <= form.startDate) errors.endDate = 'The end date must be after the start date.';
    }
  }
  if (step === 3) {
    if (!form.skills.length) errors.skills = 'Please select at least one skill.';
    required('seoExperience');
    required('writingSample');
  }
  if (step === 4) ['availability', 'employmentType', 'workplace'].forEach(required);
  if (step === 5 && !form.confirmation) errors.confirmation = 'Please confirm that your information is accurate before submitting.';
  return errors;
}

function ApplicationPage({ form, setForm, onSubmit }) {
  const [activeStep, setActiveStep] = useState(() => {
    const requested = Number(new URLSearchParams(window.location.search).get('step') || 0);
    return Number.isInteger(requested) && requested >= 0 && requested <= 5 ? requested : 0;
  });
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = submitted ? 'Application submitted | BrightPath Digital' : 'Job application | BrightPath Digital';
  }, [submitted]);

  const update = (event) => {
    const { name, value, type, checked, fileError } = event.target;
    const nextValue = type === 'checkbox' && name === 'confirmation' ? checked : value;
    if (name === 'writingSample') {
      setForm((current) => ({ ...current, writingSample: nextValue, uploadError: fileError === 'unsupported' ? 'This file format is not supported. Please upload a DOCX or PDF file.' : fileError === 'large' ? 'Your file exceeds the maximum size of 5 MB.' : '' }));
    } else {
      setForm((current) => ({ ...current, [name]: nextValue }));
    }
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      if (fileError === 'unsupported') next.writingSample = 'This file format is not supported. Please upload a DOCX or PDF file.';
      if (fileError === 'large') next.writingSample = 'Your file exceeds the maximum size of 5 MB.';
      return next;
    });
  };

  const focusFirstError = (nextErrors) => {
    const key = Object.keys(nextErrors)[0];
    if (!key) return;
    window.setTimeout(() => {
      const target = document.querySelector(`[data-focus-key="${key}"]`);
      target?.focus();
    }, 0);
  };

  const goNext = () => {
    const nextErrors = validateStep(activeStep, form);
    if (activeStep === 3 && !form.writingSample && form.uploadError) nextErrors.writingSample = form.uploadError;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { focusFirstError(nextErrors); return; }
    setActiveStep((step) => Math.min(step + 1, 5));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const goBack = () => { setErrors({}); setActiveStep((step) => Math.max(step - 1, 0)); window.scrollTo({ top: 0, behavior: 'instant' }); };
  const edit = (step) => { setErrors({}); setActiveStep(step); window.scrollTo({ top: 0, behavior: 'instant' }); };
  const submit = () => {
    const nextErrors = validateStep(5, form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { focusFirstError(nextErrors); return; }
    setSubmitted(true);
    onSubmit();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (submitted) return <PageShell page="application"><div className="content-narrow"><div className="success-card" role="status"><div className="success-icon" aria-hidden="true">✓</div><p className="eyebrow">Simulated submission</p><h1>Application submitted</h1><p>Thank you for applying for the Junior Content Writer position at BrightPath Digital.</p><p>Your application has been received.</p><p className="field-help">This is a simulated submission. No information was sent to an external server.</p><Button variant="secondary" onClick={() => navigateTo('/')}>Return to participant instructions</Button></div></div></PageShell>;

  const content = [
    <StepPersonal key="personal" form={form} update={update} errors={errors} />,
    <StepEducation key="education" form={form} update={update} errors={errors} />,
    <StepExperience key="experience" form={form} update={update} errors={errors} />,
    <StepSkills key="skills" form={form} update={update} errors={errors} fileInputRef={fileInputRef} />,
    <StepAdditional key="additional" form={form} update={update} errors={errors} />,
    <ReviewPage key="review" form={form} errors={errors} update={update} onEdit={edit} />,
  ];

  return <PageShell page="application">
    <div className="content-wide application-layout">
      <div className="application-topline"><div><p className="eyebrow">Application for</p><h1>Junior Content Writer</h1></div><Link className="back-to-job" href="/job">View job advertisement</Link></div>
      <Progress active={activeStep} />
      <section className="card application-card">
        <div className="application-content">{content[activeStep]}</div>
        <div className="form-navigation">
          {activeStep > 0 ? <Button variant="secondary" onClick={goBack}>Back</Button> : <span />}
          {activeStep < 5 ? <Button onClick={goNext}>Continue</Button> : <Button onClick={submit}>Submit application</Button>}
        </div>
      </section>
      <p className="privacy-note">Your answers remain in this browser session. They are not transmitted to a server.</p>
    </div>
  </PageShell>;
}

const ResearcherPage = import.meta.env.DEV
  ? React.lazy(() => import('./ResearcherPage.jsx'))
  : null;

export default function App() {
  const [path, setPath] = useState(getRoutePath);
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    const onPopState = () => setPath(getRoutePath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const reset = () => {
    setForm(initialForm);
    navigateTo('/');
  };
  const start = () => navigateTo('/application');

  let page;
  if (path === '/job') page = <JobPage />;
  else if (path === '/profile') page = <ProfilePage />;
  else if (path === '/application') page = <ApplicationPage form={form} setForm={setForm} onSubmit={() => {}} key="application" />;
  else if (path === '/researcher' && import.meta.env.DEV) {
    page = <React.Suspense fallback={null}>
      <ResearcherPage form={form} reset={reset} navigateTo={navigateTo} steps={steps} PageShell={PageShell} PageHeading={PageHeading} Button={Button} />
    </React.Suspense>;
  }
  else page = <InstructionsPage onStart={start} />;

  useEffect(() => {
    document.title = path === '/researcher' && import.meta.env.DEV ? 'Researcher testing controls | BrightPath Digital' : path === '/profile' ? 'Applicant profile | BrightPath Digital' : path === '/job' ? 'Junior Content Writer | BrightPath Digital' : 'Participant instructions | BrightPath Digital';
  }, [path]);

  return page;
}
