import type { Metadata } from "next"
import { Hero, Section, Heading, List, Cta } from "../components/site/Ui"
import { FACTS, WE_PUBLISH, WE_DECLINE } from "../../lib/content"
import SubmitForm from "./SubmitForm"

export const metadata: Metadata = FACTS.submissionsOpen
  ? {
      title: "Submit Your Manuscript",
      description: `Submitting to Sankofa Publishers is free. We aim to respond within ${FACTS.responseDays} calendar days. Accepted books are published with no publishing fee.`,
      alternates: { canonical: "/submissions" },
    }
  : {
      title: "Submissions Currently Closed",
      description: "Sankofa Publishers is not accepting new manuscript submissions at this time. This notice will remain in place until further notice.",
      alternates: { canonical: "/submissions" },
    }

export default function Submissions() {
  if (!FACTS.submissionsOpen) {
    return (
      <div className="sk-body">
        <Hero
          compact
          kicker="Submissions"
          title="Submissions are currently closed."
          lead="Sankofa Publishers is not accepting new manuscript submissions at this time, and this will remain the case until further notice."
        />

        <Section narrow>
          <Heading kicker="Notice" title="Thank you for your interest in Sankofa." />
          <p className="sk-p">We are currently focused on the authors and titles already on our list. Because of this, we are unable to review new manuscripts or pre-submission enquiries for the time being. Please do not send manuscripts, sample chapters or proposals to any Sankofa address while this notice is in place, as we will not be able to review them.</p>
          <p className="sk-p">When submissions reopen, this page will be updated and the submission form will return here. We appreciate your patience and your interest in publishing with us.</p>
          <p className="sk-note">Authors already published with Sankofa can continue to use the author portal and the contact page for any questions about their books.</p>
        </Section>

        <Cta
          title="Already working with Sankofa?"
          body="Existing authors can reach us through the contact page or sign in to the author portal."
          primary={{ href: "/contact", label: "Contact Us" }}
          secondary={{ href: "/portal", label: "Author Portal" }}
        />
      </div>
    )
  }

  return (
    <div className="sk-body">
      <Hero
        compact
        kicker="Submissions"
        title="Submit your manuscript."
        lead={`Submission and assessment are free. We aim to respond within ${FACTS.responseDays} calendar days. Accepted books are published with no publishing fee.`}
      />

      <Section narrow>
        <Heading kicker="Before you submit" title="What we look for." />
        <List items={WE_PUBLISH} />
        <h3 className="sk-h3" style={{ marginTop: 28 }}>What we do not publish</h3>
        <List items={WE_DECLINE} no />
        <p className="sk-note">We do not guarantee acceptance, sales, reviews or placement. Buying an optional service never influences our decision.</p>
      </Section>

      <Section tone="paper" narrow id="form">
        <Heading kicker="The form" title="Tell us about your book." />
        <SubmitForm />
      </Section>

      <Cta
        title="Want to see the whole path first?"
        body="Read how a manuscript moves from submission to publication."
        primary={{ href: "/how-it-works", label: "How It Works" }}
        secondary={{ href: "/faq", label: "Read the FAQ" }}
      />
    </div>
  )
}
