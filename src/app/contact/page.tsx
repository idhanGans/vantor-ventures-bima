"use client";

import { Metadata } from "next";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { BreadcrumbJsonLd } from "@/components/seo/StructuredData";
import styles from "@/components/contact/Contact.module.css";

interface FormInputs {
  fullName: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInputs>();

  const onSubmit = (data: FormInputs) => {
    console.log("Form Data:", data);
    setIsSubmitted(true);
  };

  return (
    <div
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://vantorventures.com" },
          { name: "Contact", url: "https://vantorventures.com/contact" },
        ]}
      />
      <div className={styles.contactContainer}>
        <div className={styles.formWrapper}>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label}>Full Name</label>
                <input
                  className={styles.input}
                  {...register("fullName", { required: true })}
                />
                {errors.fullName && (
                  <span className={styles.error}>Required</span>
                )}
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Email</label>
                <input
                  className={styles.input}
                  type="email"
                  {...register("email", {
                    required: true,
                    pattern: /^\S+@\S+$/i,
                  })}
                />
                {errors.email && (
                  <span className={styles.error}>Invalid email</span>
                )}
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Company Name</label>
                <input className={styles.input} {...register("company")} />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Service Interest</label>
                <select className={styles.input} {...register("service")}>
                  <option>Audio</option>
                  <option>eCommerce</option>
                  <option>Mobile Apps</option>
                  <option>Casinos</option>
                  <option>Other</option>
                  <option>Not Sure</option>
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Budget Range</label>
                <select className={styles.input} {...register("budget")}>
                  <option>Under $10K</option>
                  <option>$10K-$50K</option>
                  <option>$50K-$100K</option>
                  <option>$100K+</option>
                  <option>Prefer Not to Say</option>
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Message</label>
                <textarea
                  className={styles.input}
                  rows={4}
                  {...register("message")}
                />
              </div>
              <Button
                variant="primary"
                size="lg"
                type="submit"
                style={{ width: "100%" }}
              >
                Send Message →
              </Button>
            </form>
          ) : (
            <div style={{ textAlign: "center", padding: "var(--space-xl) 0" }}>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "var(--text-h2)",
                }}
              >
                Thank you!
              </h2>
              <p style={{ color: "var(--text-secondary)", marginTop: "12px" }}>
                We'll be in touch within 24 hours.
              </p>
            </div>
          )}
        </div>

        <div className={styles.infoWrapper}>
          <div className={styles.contactDetails}>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "var(--text-h2)",
              }}
            >
              Get in Touch
            </h2>
            <div className={styles.detailItem}>
              <span>✉️</span> hello@vantorventures.com
            </div>
            <div className={styles.detailItem}>
              <span>📞</span> +1 (555) 000-0000
            </div>
            <div className={styles.detailItem}>
              <span>📍</span> Global Headquarters, New York
            </div>
          </div>
          <div className={styles.bookingCard}>
            <p style={{ color: "var(--text-secondary)", marginBottom: "12px" }}>
              Prefer a call?
            </p>
            <Button variant="outline" size="md" href="https://calendly.com">
              Book a Strategy Session →
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.stickyCTA}>
        <span
          style={{
            color: "var(--text-primary)",
            fontSize: "var(--text-body-sm)",
          }}
        >
          Ready to start?
        </span>
        <Button variant="primary" size="sm" href="/contact">
          Book a Call
        </Button>
        <button
          onClick={() => {
            /* handle close */
          }}
          style={{
            background: "none",
            border: "none",
            color: "var(--text-muted)",
            cursor: "pointer",
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
