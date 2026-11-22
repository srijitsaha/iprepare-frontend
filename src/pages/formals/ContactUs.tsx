import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  ArrowUp,
  Bug,
  CalendarDays,
  ChevronRight,
  Clock3,
  GraduationCap,
  HelpCircle,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";

const sections = [
  { id: "contact-form", title: "Send a Message", icon: MessageCircle },
  { id: "support", title: "Support Areas", icon: HelpCircle },
  { id: "response", title: "Response Times", icon: Clock3 },
  { id: "details", title: "Contact Details", icon: Mail },
];

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

const Section = ({ id, title, children }: SectionProps) => {
  return (
    <section id={id} className="scroll-mt-24 border-b pb-8 last:border-0">
      <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {title}
      </h2>
      <div className="space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
        {children}
      </div>
    </section>
  );
};

export const ContactUs: React.FC = () => {
  const [activeSection, setActiveSection] = useState("contact-form");
  const [submitted, setSubmitted] = useState(false);

  const navigateToSection = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "iPrepare support request");
    const message = String(data.get("message") ?? "");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    setSubmitted(true);
    window.location.href = `mailto:support@iprepare.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <img src="/Icon Without Logo.png" className="size-6" alt="" />
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight">iPrepare</p>
            <p className="text-xs text-muted-foreground">
              Exam Preparation &amp; Quiz Platform
            </p>
          </div>
        </div>
      </header>

      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-sm text-muted-foreground">
            <MessageCircle className="size-4" />
            Help &amp; Support
          </div>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Questions about an exam, account, quiz challenge, or technical issue?
            Send us a message and our team will be happy to help.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4" />
              Support available throughout the year
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-4" />
              Clear, secure support
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-8 lg:py-14">
        <aside className="h-fit lg:sticky lg:top-6">
          <div className="rounded-xl border bg-card p-4">
            <h2 className="mb-4 px-2 text-sm font-semibold">On this page</h2>
            <nav aria-label="Contact Us sections" className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => navigateToSection(section.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      isActive
                        ? "bg-primary/10 font-medium text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="flex-1">{section.title}</span>
                    {isActive && <ChevronRight className="size-4" />}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <article className="min-w-0 space-y-8">
          <div className="rounded-xl border bg-muted/30 p-5 sm:p-6">
            <h2 className="mb-2 font-semibold">How can we help?</h2>
            <p className="text-sm leading-7 text-muted-foreground">
              Include as much detail as possible in your message, such as the
              exam or feature involved and any relevant account information.
              Never include passwords or payment credentials.
            </p>
          </div>

          <Section id="contact-form" title="Send a Message">
            <form
              onSubmit={handleSubmit}
              className="grid gap-5 rounded-xl border bg-card p-5 sm:p-6"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-foreground">
                  Name
                  <input
                    name="name"
                    type="text"
                    required
                    className="h-11 rounded-lg border bg-background px-3 font-normal text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-foreground">
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    className="h-11 rounded-lg border bg-background px-3 font-normal text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-medium text-foreground">
                Subject
                <input
                  name="subject"
                  type="text"
                  required
                  className="h-11 rounded-lg border bg-background px-3 font-normal text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-foreground">
                Message
                <textarea
                  name="message"
                  required
                  rows={7}
                  className="resize-y rounded-lg border bg-background px-3 py-3 font-normal text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Send className="size-4" />
                  Send Message
                </button>
                {submitted && (
                  <p role="status" className="text-sm text-muted-foreground">
                    Your email application should open with the message prepared.
                  </p>
                )}
              </div>
            </form>
          </Section>

          <Section id="support" title="Support Areas">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border p-5">
                <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <GraduationCap className="size-5" />
                </div>
                <h3 className="font-semibold text-foreground">Exams &amp; quizzes</h3>
                <p className="mt-2">
                  Questions about exam selection, quiz attempts, results, and scoring.
                </p>
              </div>
              <div className="rounded-xl border p-5">
                <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Bug className="size-5" />
                </div>
                <h3 className="font-semibold text-foreground">Technical support</h3>
                <p className="mt-2">
                  Report an issue, unexpected behavior, or difficulty using the platform.
                </p>
              </div>
              <div className="rounded-xl border p-5">
                <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <ShieldCheck className="size-5" />
                </div>
                <h3 className="font-semibold text-foreground">Account &amp; privacy</h3>
                <p className="mt-2">
                  Account access, privacy requests, and other security concerns.
                </p>
              </div>
            </div>
          </Section>

          <Section id="response" title="Response Times">
            <p>
              We aim to respond to support messages within two business days.
              Questions involving account security or privacy may require additional
              verification and may take longer to resolve.
            </p>
            <p>
              For urgent account security concerns, mark the subject line as
              &quot;Urgent - Security&quot; so the message can be prioritised.
            </p>
          </Section>

          <Section id="details" title="Contact Details">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border p-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">General support</h3>
                  <p className="mt-1 text-sm">Questions and technical help</p>
                  <a
                    href="mailto:support@iprepare.com"
                    className="break-all text-sm font-medium text-primary hover:underline"
                  >
                    support@iprepare.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border p-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Privacy support</h3>
                  <p className="mt-1 text-sm">Privacy and data requests</p>
                  <a
                    href="mailto:privacypolicy@iprepare.com"
                    className="break-all text-sm font-medium text-primary hover:underline"
                  >
                    privacypolicy@iprepare.com
                  </a>
                </div>
              </div>
            </div>
          </Section>

          <footer className="flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">iPrepare</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Practise. Challenge. Track your progress.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 self-start rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted sm:self-auto"
            >
              Back to top
              <ArrowUp className="size-4" />
            </button>
          </footer>
        </article>
      </div>
    </main>
  );
};