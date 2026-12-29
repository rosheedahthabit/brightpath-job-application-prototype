import React, { useState } from 'react';
import './researcher.css';

const previewMessages = {
  empty: { label: 'Empty required field', text: 'Please complete this field.' },
  email: { label: 'Invalid email', text: 'Enter a valid email address, for example name@example.com.' },
  dates: { label: 'Invalid employment dates', text: 'The end date must be after the start date.' },
  skills: { label: 'No skills selected', text: 'Please select at least one skill.' },
  format: { label: 'Unsupported file format', text: 'This file format is not supported. Please upload a DOCX or PDF file.' },
  size: { label: 'File too large', text: 'Your file exceeds the maximum size of 5 MB.' },
  confirm: { label: 'Confirmation not selected', text: 'Please confirm that your information is accurate before submitting.' },
};

export default function ResearcherPage({ form, reset, navigateTo, steps, PageShell, PageHeading, Button }) {
  const [selectedStep, setSelectedStep] = useState(0);
  const [selectedError, setSelectedError] = useState('empty');

  const sectionStatus = [
    ['Personal information', ['fullName', 'email', 'phone', 'location'].every((key) => Boolean(form[key]))],
    ['Education', ['qualification', 'institution', 'fieldOfStudy', 'graduationYear'].every((key) => Boolean(form[key]))],
    ['Work experience', form.hasExperience === 'no' || (form.hasExperience === 'yes' && ['jobTitle', 'company', 'startDate', 'endDate', 'responsibilities'].every((key) => Boolean(form[key])))],
    ['Skills and documents', form.skills.length > 0 && Boolean(form.seoExperience) && Boolean(form.writingSample)],
    ['Additional information', ['availability', 'employmentType', 'workplace'].every((key) => Boolean(form[key]))],
    ['Review confirmation', Boolean(form.confirmation)],
  ];
  const completedCount = sectionStatus.filter(([, complete]) => complete).length;

  return <PageShell page="researcher">
    <div className="content-wide">
      <PageHeading eyebrow="Researcher access · hidden from participant navigation" title="Testing controls">
        <p>Use these controls between sessions to inspect the prototype, check completion status, or begin a clean participant journey.</p>
      </PageHeading>
      <div className="researcher-grid">
        <section className="card researcher-card">
          <h2>Participant journey</h2>
          <p>Current completion status: <strong>{completedCount} of 6 sections complete</strong></p>
          <ul className="status-list">
            {sectionStatus.map(([label, complete]) => <li key={label}>
              <span className={complete ? 'status-dot done' : 'status-dot'} aria-hidden="true" />
              {label}
              <span className="status-text">{complete ? 'Complete' : 'Not complete'}</span>
            </li>)}
          </ul>
          <div className="research-actions">
            <Button variant="secondary" onClick={() => navigateTo('/')}>Restart participant journey</Button>
            <Button variant="danger" onClick={reset}>Reset application and clear answers</Button>
          </div>
        </section>

        <section className="card researcher-card">
          <h2>Preview application sections</h2>
          <p>Open any section in the application flow. Previewing a section does not change participant answers.</p>
          <label htmlFor="research-step">Select a section</label>
          <select id="research-step" value={selectedStep} onChange={(event) => setSelectedStep(Number(event.target.value))}>
            {steps.map((step, index) => <option key={step} value={index}>{step}</option>)}
          </select>
          <Button onClick={() => navigateTo(`/application?step=${selectedStep}`)}>Open section preview</Button>
        </section>

        <section className="card researcher-card error-preview-card">
          <h2>Preview validation messages</h2>
          <p>Choose an example to preview the wording and visual style used for validation errors.</p>
          <label htmlFor="research-error">Validation example</label>
          <select id="research-error" value={selectedError} onChange={(event) => setSelectedError(event.target.value)}>
            {Object.entries(previewMessages).map(([key, message]) => <option value={key} key={key}>{message.label}</option>)}
          </select>
          <div className="preview-error" role="status">
            <span aria-hidden="true">!</span>
            {previewMessages[selectedError].text}
          </div>
        </section>
      </div>
    </div>
  </PageShell>;
}
