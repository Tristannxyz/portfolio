import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  MessageSquare,
  Send,
  User,
} from "lucide-react";
import {
  initialComments,
  personalInfo,
  socialLinks,
  type GuestbookComment,
} from "../data/content";
import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { TopographicCanvas } from "./TopographicCanvas";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { db } from "../lib/firebase";

function formatCommentDate(ms?: number): string {
  if (!ms) return "Just now";
  const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 60) return "Just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}


function SocialBrandIcon({ id }: { id: string }) {
  switch (id) {
    case "linkedin":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0a66c2] text-white shadow-sm">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
          </svg>
        </div>
      );
    case "instagram":
      return (
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
          style={{
            background:
              "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="18" height="18" x="3" y="3" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          </svg>
        </div>
      );
    case "github":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-zinc-950">
          <svg viewBox="0 0 24 24" className="h-9 w-9 fill-current" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
          </svg>
        </div>
      );
    case "facebook":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1877f2] text-white shadow-sm">
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
          </svg>
        </div>
      );
    default:
      return null;
  }
}

/**
 * Light-mode Contact & Guestbook section matching the 2-column Bento layout:
 * Left: Contact form card + Find Me social links card
 * Right: Write a Comment card + Scrollable Comments feed
 */
export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef);

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  // Guestbook state (synced in real time with Firebase Firestore)
  const [comments, setComments] = useState<GuestbookComment[]>(initialComments);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [commentError, setCommentError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  useEffect(() => {
    const q = query(
      collection(db, "comments"),
      orderBy("createdAtMs", "desc")
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const liveComments: GuestbookComment[] = snapshot.docs.map((doc) => {
          const data = doc.data() as {
            name?: string;
            message?: string;
            avatarInitials?: string;
            createdAtMs?: number;
          };
          return {
            id: doc.id,
            name: data.name ?? "Visitor",
            message: data.message ?? "",
            avatarInitials: data.avatarInitials ?? "V",
            createdAt: formatCommentDate(data.createdAtMs),
          };
        });
        setComments([...liveComments, ...initialComments]);
      },
      () => {
        // Keep fallback initialComments if Firestore is unavailable
      }
    );

    return () => unsubscribe();
  }, []);

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
    setContactError(null);
    setContactSent(false);

    if (!accessKey) {
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${contactName.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\n\n${contactMessage.trim()}`
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      setContactSent(true);
      setContactName("");
      setContactEmail("");
      setContactMessage("");
      setTimeout(() => setContactSent(false), 4500);
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: contactName.trim(),
          email: contactEmail.trim(),
          subject: `Portfolio Inquiry from ${contactName.trim()}`,
          message: contactMessage.trim(),
        }),
      });
      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send message.");
      }

      setContactSent(true);
      setContactName("");
      setContactEmail("");
      setContactMessage("");
      setTimeout(() => setContactSent(false), 5000);
    } catch (err) {
      setContactError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleCommentSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim() || isSubmittingComment) {
      return;
    }

    const trimmedName = commentName.trim();
    const trimmedMessage = commentText.trim();
    const initials = trimmedName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");

    setIsSubmittingComment(true);
    setCommentError(null);
    try {
      await addDoc(collection(db, "comments"), {
        name: trimmedName,
        message: trimmedMessage,
        avatarInitials: initials || "G",
        createdAtMs: Date.now(),
        createdAt: serverTimestamp(),
      });
      setCommentName("");
      setCommentText("");
    } catch {
      setCommentError("Could not post comment. Please try again.");
    } finally {
      setIsSubmittingComment(false);
    }
  };

  return (
    <section
      id="Contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-white px-[5%] lg:px-[10%] pt-16 sm:pt-24 pb-20 text-zinc-950"
    >
      <TopographicCanvas mode="light" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <h2
          data-reveal
          className="mb-12 sm:mb-16 text-center text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-tight text-zinc-950"
        >
          Contact me
        </h2>

        <div
          data-reveal-group
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Left Column: Contact Form + Find Me Social Card */}
          <div className="lg:col-span-6 space-y-8">
            {/* Contact Form Card */}
            <div className="bento-card-shadow rounded-[24px] border border-zinc-200/70 bg-white p-6 sm:p-10">
              <h3 className="text-2xl sm:text-[30px] font-bold text-[#2c67ed]">
                Contact
              </h3>
              <p className="mt-1 text-sm text-zinc-600">
                Have a question, project idea, or want to connect? Send me a
                message.
              </p>

              <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                <div className="group relative flex items-center rounded-xl bg-zinc-100/80 px-4 ring-1 ring-transparent transition-all focus-within:bg-white focus-within:ring-[#2c67ed]">
                  <User className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-focus-within:text-[#2c67ed]" />
                  <input
                    id="contact-name"
                    name="contactName"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Your Name"
                    aria-label="Your Name"
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                  />
                </div>

                <div className="group relative flex items-center rounded-xl bg-zinc-100/80 px-4 ring-1 ring-transparent transition-all focus-within:bg-white focus-within:ring-[#2c67ed]">
                  <Mail className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-focus-within:text-[#2c67ed]" />
                  <input
                    id="contact-email"
                    name="contactEmail"
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="Your Email"
                    aria-label="Your Email"
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                  />
                </div>

                <div className="group relative flex items-start rounded-xl bg-zinc-100/80 px-4 pt-3.5 ring-1 ring-transparent transition-all focus-within:bg-white focus-within:ring-[#2c67ed]">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-focus-within:text-[#2c67ed]" />
                  <textarea
                    id="contact-message"
                    name="contactMessage"
                    required
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Your Message"
                    aria-label="Your Message"
                    className="w-full resize-none bg-transparent px-3 pb-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2c67ed] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(44,103,237,0.3)] transition-all hover:bg-[#3c84f6] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send message</span>
                    </>
                  )}
                </button>

                {contactSent && (
                  <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                    {import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
                      ? "Message sent! I'll get back to you soon."
                      : "Opening your email client to send the message!"}
                  </p>
                )}

                {contactError && (
                  <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-red-600">
                    <AlertCircle className="h-4 w-4" />
                    {contactError}
                  </p>
                )}
              </form>
            </div>

            {/* Find Me Social Card */}
            <div className="bento-card-shadow rounded-[24px] border border-zinc-200/70 bg-white p-6 sm:p-10">
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-900">
                Find Me
              </h3>

              {/* Highlighted Dark-Navy Email Banner with Copy Button */}
              <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#2c67ed]/30 bg-gradient-to-r from-[#0a1333] via-[#0d1942] to-[#0a1333] px-4 py-3.5 shadow-[0_8px_24px_rgba(10,19,51,0.18)]">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6"
                      aria-hidden="true"
                    >
                      <path
                        d="M22 6.5V17.5C22 18.6 21.1 19.5 20 19.5H17.5V10.4L12 14.5L6.5 10.4V19.5H4C2.9 19.5 2 18.6 2 17.5V6.5C2 5.1 3.5 4.3 4.7 5.1L6.5 6.4L12 10.5L17.5 6.4L19.3 5.1C20.5 4.3 22 5.1 22 6.5Z"
                        fill="#EA4335"
                      />
                      <path
                        d="M2 8.2V17.5C2 18.6 2.9 19.5 4 19.5H6.5V10.4L2 7V8.2Z"
                        fill="#4285F4"
                      />
                      <path
                        d="M22 8.2V17.5C22 18.6 21.1 19.5 20 19.5H17.5V10.4L22 7V8.2Z"
                        fill="#34A853"
                      />
                      <path
                        d="M17.5 6.4V10.4L22 7V6.5C22 5.1 20.5 4.3 19.3 5.1L17.5 6.4Z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M6.5 6.4V10.4L2 7V6.5C2 5.1 3.5 4.3 4.7 5.1L6.5 6.4Z"
                        fill="#C5221F"
                      />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      EMAIL
                    </p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="block truncate text-sm sm:text-base font-semibold text-[#3c84f6] hover:underline"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 cursor-pointer rounded-xl bg-[#2c67ed] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#3c84f6]"
                >
                  {copiedEmail ? "Copied!" : "Copy"}
                </button>
              </div>

              <div className="mt-4 divide-y divide-zinc-200/80">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between py-4 first:pt-2 last:pb-2 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <SocialBrandIcon id={social.id} />
                      <div>
                        <p className="text-sm sm:text-base font-bold text-zinc-950 transition-colors group-hover:text-[#2c67ed]">
                          {social.name}
                        </p>
                        <p className="text-xs sm:text-sm text-zinc-500">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-zinc-400 transition-all group-hover:translate-x-0.5 group-hover:text-[#2c67ed]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Write a Comment + Comments Feed */}
          <div className="lg:col-span-6 space-y-8">
            {/* Write a Comment Card */}
            <div className="bento-card-shadow rounded-[24px] border border-zinc-200/70 bg-white p-6 sm:p-10">
              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-6 w-6 text-[#2c67ed]" />
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-900">
                  Write a Comment
                </h3>
              </div>

              <form onSubmit={handleCommentSubmit} className="mt-5 space-y-4">
                <div className="group relative flex items-center rounded-xl bg-zinc-100/80 px-4 ring-1 ring-transparent transition-all focus-within:bg-white focus-within:ring-[#2c67ed]">
                  <User className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-focus-within:text-[#2c67ed]" />
                  <input
                    id="comment-name"
                    name="commentName"
                    type="text"
                    required
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    placeholder="Your Name"
                    aria-label="Commenter Name"
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                  />
                </div>

                <div className="group relative flex items-start rounded-xl bg-zinc-100/80 px-4 pt-3.5 ring-1 ring-transparent transition-all focus-within:bg-white focus-within:ring-[#2c67ed]">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-focus-within:text-[#2c67ed]" />
                  <textarea
                    id="comment-text"
                    name="commentText"
                    required
                    rows={3}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Leave a note or feedback..."
                    aria-label="Comment Message"
                    className="w-full resize-none bg-transparent px-3 pb-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingComment}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2c67ed] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(44,103,237,0.3)] transition-all hover:bg-[#3c84f6] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmittingComment ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Submit a Comment</span>
                    </>
                  )}
                </button>

                {commentError && (
                  <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-red-600">
                    <AlertCircle className="h-4 w-4" />
                    {commentError}
                  </p>
                )}
              </form>
            </div>

            {/* Comments Feed Card */}
            <div className="bento-card-shadow rounded-[24px] border border-zinc-200/70 bg-white p-6 sm:p-10">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-bold text-zinc-900">
                  Comments ( {comments.length} )
                </h3>
                <span className="text-xs text-zinc-400">Guestbook</span>
              </div>

              <div className="max-h-[300px] space-y-3 overflow-y-auto pr-1">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="flex gap-3.5 rounded-2xl border border-zinc-100 bg-zinc-50/80 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2c67ed]/15 text-xs font-bold text-[#2c67ed]">
                      {comment.avatarInitials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-bold text-zinc-900">
                          {comment.name}
                        </p>
                        <span className="shrink-0 text-[11px] text-zinc-400">
                          {comment.createdAt}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-zinc-600">
                        {comment.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
