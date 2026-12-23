import {
  ArrowUpRight,
  AtSign,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { CONTACT_CHANNELS, type ContactChannel, PROFILE } from '../data/portfolioData';

function ChannelIcon({ id }: { id: ContactChannel['id'] }) {
  switch (id) {
    case 'email':
      return <Mail size={20} aria-hidden="true" />;
    case 'linkedin':
      return <Briefcase size={20} aria-hidden="true" />;
    case 'github':
      return <Code2 size={20} aria-hidden="true" />;
  }
}

interface SubmittedMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedMessage | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const buildMailtoHref = (payload: SubmittedMessage) =>
    `mailto:${PROFILE.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(
      `Halo ${PROFILE.displayName},\n\n${payload.message}\n\nSalam,\n${payload.name} (${payload.email})`,
    )}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload: SubmittedMessage = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };
    setSubmitted(payload);
    window.location.href = buildMailtoHref(payload);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoDraftHref = submitted ? buildMailtoHref(submitted) : undefined;

  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 border-t border-outline"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Mari Terhubung &amp; Berkolaborasi
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {CONTACT_CHANNELS.map((channel) => (
              <div
                key={channel.id}
                className="flex items-center justify-between gap-2 rounded-lg bg-surface border border-outline transition-colors duration-state-change ease-state-change hover:bg-tertiary hover:border-primary/50"
              >
                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="flex-1 min-w-0 flex items-center justify-between gap-4 p-4 sm:p-5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-background border border-outline text-primary shrink-0">
                      <ChannelIcon id={channel.id} />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <h3 className="font-headline text-title-md text-primary">{channel.label}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant truncate">
                        {channel.value}
                      </p>
                    </div>
                  </div>
                  {channel.id !== 'email' && (
                    <ArrowUpRight size={20} className="text-primary shrink-0" aria-hidden="true" />
                  )}
                </a>

                {channel.id === 'email' && (
                  <div className="flex items-center gap-1 pr-4 sm:pr-5 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copiedEmail ? 'Email berhasil disalin' : 'Salin alamat email'}
                      title={copiedEmail ? 'Tersalin' : 'Salin email'}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {copiedEmail ? (
                        <Check size={16} className="text-primary" aria-hidden="true" />
                      ) : (
                        <Copy size={16} aria-hidden="true" />
                      )}
                    </button>
                    <a
                      href={channel.href}
                      aria-label="Kirim email langsung"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-md text-primary hover:bg-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 rounded-xl bg-surface border border-outline flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-2 w-full">
                <span className="font-label text-label-md text-primary">Nama Lengkap</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama Anda"
                  className="w-full px-4 py-3 rounded-md bg-background text-on-surface placeholder-on-surface-variant/60 border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-2 w-full">
                <span className="font-label text-label-md text-primary">Alamat Email</span>
                <div className="relative flex items-center">
                  <AtSign
                    size={18}
                    aria-hidden="true"
                    className="text-on-surface-variant absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.co.id"
                    className="w-full pl-11 pr-4 py-3 rounded-md bg-background text-on-surface placeholder-on-surface-variant/60 border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-2 w-full">
              <span className="font-label text-label-md text-primary">Topik Diskusi</span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-3 rounded-md bg-background text-on-surface border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-2 w-full">
              <span className="font-label text-label-md text-primary">Pesan</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-md bg-background text-on-surface border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none resize-y"
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <span className="font-body text-body-sm text-on-surface-variant">
                Biasanya membalas dalam 1×24 jam kerja.
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-primary-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Send size={18} aria-hidden="true" />
                <span>Kirim Pesan</span>
              </button>
            </div>

            {submitted && (
              <div
                role="status"
                className="p-4 rounded-md bg-surface-container border border-primary/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="font-body text-body-sm text-on-surface">
                    Terima kasih, {submitted.name}! Aplikasi email Anda diarahkan untuk mengirim
                    pesan ke {PROFILE.email}.
                  </p>
                </div>
                {mailtoDraftHref && (
                  <a
                    href={mailtoDraftHref}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:text-primary-muted whitespace-nowrap shrink-0 underline underline-offset-4"
                  >
                    <span>Buka di Email</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
