"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "../Container";
import { Grid } from "../Grid";
import { SectionTag } from "../SectionTag";
import { contact, site } from "@/content/site";

type FieldValues = { name: string; institution: string; email: string; problem: string };
type FieldErrors = Partial<Record<keyof FieldValues, string>>;

type FieldDef = {
  id: string;
  name: string;
  label: string;
  tag: string;
  type: string;
  autoComplete?: string;
  placeholder: string;
  error: string;
  ltr?: boolean;
};

const { fields } = contact.form;
const formFields: readonly FieldDef[] = fields;

const validators: Record<keyof FieldValues, (value: string) => string> = {
  name: (v) => (v.length >= 2 ? "" : fields[0].error),
  institution: (v) => (v.length >= 2 ? "" : fields[1].error),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : fields[2].error),
  problem: (v) => (v.length >= 8 ? "" : fields[3].error),
};

const emptyValues: FieldValues = { name: "", institution: "", email: "", problem: "" };

/** 7. Contact — direct email with copy helper, and the short form. */
export function Contact() {
  const [values, setValues] = useState<FieldValues>(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FieldValues, boolean>>>({});
  const [wantsCall, setWantsCall] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [summary, setSummary] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [copied, setCopied] = useState(false);

  const confirmRef = useRef<HTMLDivElement>(null);
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (sent) confirmRef.current?.focus();
  }, [sent]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const validateField = (field: keyof FieldValues, value: string) => {
    const message = validators[field](value.trim());
    setErrors((prev) => ({ ...prev, [field]: message }));
    return !message;
  };

  const onChange = (field: keyof FieldValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) validateField(field, value);
  };

  const onBlur = (field: keyof FieldValues) => {
    if (errors[field]) setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");

    let firstInvalid: HTMLInputElement | null = null;
    (Object.keys(validators) as (keyof FieldValues)[]).forEach((field) => {
      const ok = validateField(field, values[field]);
      if (!ok && !firstInvalid) firstInvalid = document.getElementById(`field-${shortId(field)}`) as HTMLInputElement;
    });

    if (firstInvalid) {
      (firstInvalid as HTMLInputElement).focus();
      return;
    }

    setSending(true);
    try {
      const response = await fetch(contact.form.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          organisation: values.institution.trim(),
          email: values.email.trim(),
          problem: values.problem.trim(),
          wantsCall,
        }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      let data: { success?: boolean | string } | null = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }
      if (data && (data.success === false || data.success === "false")) throw new Error("Submission rejected");

      const labels = contact.form.summaryLabels;
      setSummary(
        [
          `${labels.name}: ${values.name.trim()}`,
          `${labels.organisation}: ${values.institution.trim()}`,
          `${labels.email}: ${values.email.trim()}`,
          `${labels.problem}: ${values.problem.trim()}`,
          wantsCall ? labels.callYes : labels.callNo,
        ].join("\n"),
      );
      setSent(true);
    } catch {
      setSubmitError(contact.form.submitError);
    } finally {
      setSending(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const area = document.createElement("textarea");
      area.value = site.email;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <Container>
        <Grid>
          <div className="contact__intro" data-reveal>
            <SectionTag num="06">
              <span>{contact.tag}</span>
            </SectionTag>
            <h2 id="contact-heading" className="section-title">
              {contact.title}
            </h2>
            <p className="contact__lead">{contact.lead}</p>

            <div className="contact__direct">
              <span className="contact__direct-label">{contact.directLabel}</span>
              <div className="contact__email-row">
                <a className="contact__email mono ltr" dir="ltr" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  id="copy-email-btn"
                  data-email={site.email}
                  data-copied={copied ? "true" : "false"}
                  aria-label={`نسخ البريد الإلكتروني ${site.email}`}
                  onClick={copyEmail}
                >
                  {copied ? contact.copiedLabel : contact.copyLabel}
                </button>
              </div>
              <span className="contact__location">{contact.location}</span>
            </div>
          </div>

          <div className="contact__form-wrap" data-reveal>
            <form id="contact-form" className="form" noValidate onSubmit={handleSubmit} hidden={sent}>
              <div className="form__row">
                {formFields.slice(0, 2).map((field) => (
                  <div className="field" key={field.id}>
                    <label className="field__label" htmlFor={field.id}>
                      <span>{field.label}</span>
                      <span className="field__tag">{field.tag}</span>
                    </label>
                    <input
                      id={field.id}
                      name={field.name}
                      type={field.type}
                      className="field__input"
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      required
                      value={values[field.name as keyof FieldValues]}
                      aria-invalid={errors[field.name as keyof FieldValues] ? "true" : "false"}
                      onChange={(e) => onChange(field.name as keyof FieldValues, e.target.value)}
                      onBlur={() => onBlur(field.name as keyof FieldValues)}
                    />
                    <span className="field__error" id={`error-${shortId(field.name as keyof FieldValues)}`} role="alert">
                      {errors[field.name as keyof FieldValues] ?? ""}
                    </span>
                  </div>
                ))}
              </div>

              {formFields.slice(2).map((field) => (
                <div className="field" key={field.id}>
                  <label className="field__label" htmlFor={field.id}>
                    <span>{field.label}</span>
                    <span className="field__tag">{field.tag}</span>
                  </label>
                  <input
                    id={field.id}
                    name={field.name}
                    type={field.type}
                    className={`field__input${field.ltr ? " field__input--ltr" : ""}`}
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                    required
                    value={values[field.name as keyof FieldValues]}
                    aria-invalid={errors[field.name as keyof FieldValues] ? "true" : "false"}
                    onChange={(e) => onChange(field.name as keyof FieldValues, e.target.value)}
                    onBlur={() => onBlur(field.name as keyof FieldValues)}
                  />
                  <span className="field__error" id={`error-${shortId(field.name as keyof FieldValues)}`} role="alert">
                    {errors[field.name as keyof FieldValues] ?? ""}
                  </span>
                </div>
              ))}

              <label className="call-pref" htmlFor="field-call">
                <input
                  id="field-call"
                  name="wantCall"
                  type="checkbox"
                  className="call-pref__input"
                  checked={wantsCall}
                  onChange={(e) => setWantsCall(e.target.checked)}
                />
                <span>{contact.form.callPrefLabel}</span>
              </label>

              <div className="form__actions">
                <button type="submit" className="btn" id="submit-btn" disabled={sending}>
                  <span id="submit-btn-label">{sending ? contact.form.submitBusyLabel : contact.form.submitLabel}</span>
                  <span className="btn__arrow" aria-hidden="true">
                    ←
                  </span>
                </button>
                <span className="form__note">{contact.form.note}</span>
              </div>

              <p id="form-submit-error" className="form__submit-error" role="alert" aria-live="assertive">
                {submitError}
              </p>
            </form>

            <div
              id="form-confirm"
              className="form-confirm"
              ref={confirmRef}
              hidden={!sent}
              aria-live="polite"
              tabIndex={-1}
            >
              <h3 className="form-confirm__title">{contact.form.confirmTitle}</h3>
              <p className="form-confirm__text">{contact.form.confirmText}</p>
              <p id="confirm-summary" className="form-confirm__summary">
                {summary}
              </p>
            </div>

            <div className="contact__whatsapp">
              <a className="btn btn--outline" href={site.whatsappUrl} target="_blank" rel="noopener">
                <span>{site.whatsappLabel}</span>
              </a>
            </div>
          </div>
        </Grid>
      </Container>
    </section>
  );
}

/** field ids in the design are field-name / field-org / field-email / field-problem */
function shortId(field: keyof FieldValues) {
  return field === "institution" ? "org" : field;
}
