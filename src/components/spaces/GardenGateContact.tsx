import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { BotanicalBloom } from '../BotanicalBloom';
import { GithubIcon, LinkedinIcon } from '../BrandIcons';
import { GARDENER } from '../../data/gardenData';

interface GardenGateContactProps {
  isNight: boolean;
}

export const GardenGateContact: React.FC<GardenGateContactProps> = ({ isNight }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [receipt, setReceipt] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(GARDENER.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message.');
      return;
    }
    setError(null);
    setReceipt(`GATE-${Math.floor(1000 + Math.random() * 9000)}`);
    setName('');
    setEmail('');
    setMessage('');
  };

  const bg = isNight ? 'bg-[#140E10]' : 'bg-[#23191D]';
  const cardBg = isNight ? 'bg-[#241A1E]' : 'bg-[#2E2126]';

  return (
    <section className={`min-h-screen px-5 pt-24 pb-24 text-[#FAF2F2] transition-colors duration-700 sm:px-10 lg:pl-48 lg:pr-14 ${bg}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#E8AEB0]/25 pb-9 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#E8AEB0]">
              The Garden Gate · Contact
            </p>
            <h1 className="mt-2.5 font-serif text-4xl font-light text-[#FAF2F2] sm:text-6xl">
              Say <span className="italic text-[#F0B2B6]">Hello</span>
            </h1>
            <p className="font-literary mt-4 max-w-xl text-sm leading-relaxed text-[#F2E2E3]/82 sm:text-[15.5px]">
              Reach out for AI/ML, NLP/LLM, data science, or software
              engineering internships — or to talk about any project growing in
              this garden.
            </p>
          </div>
          <BotanicalBloom
            kind="rose"
            petalColor="#F0B2B6"
            centerColor="#E9CAA0"
            className="hidden h-20 w-20 shrink-0 animate-sway sm:block"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#E9CAA0]/35 bg-[#B56F77]/35 p-6 text-[#FAF2F2]">
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#E9CAA0]">
                Garden Gate · Open
              </p>
              <p className="mt-2 font-serif text-2xl font-light">
                Open to internships &amp; collaborations.
              </p>
              <p className="font-literary mt-2 text-xs leading-relaxed text-[#F2E2E3]/85">
                {GARDENER.availability}
              </p>
            </div>

            <div className={`rounded-2xl border border-[#E8AEB0]/28 p-4 sm:p-5 ${cardBg}`}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0B2B6]/20 text-[#F0B2B6]">
                    <Mail className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-sans text-[10px] uppercase tracking-wider text-[#E8AEB0]">
                      Email
                    </p>
                    <a
                      href={`mailto:${GARDENER.contact.email}`}
                      className="block truncate text-xs font-medium text-[#FAF2F2] hover:text-[#F0B2B6] sm:text-[13px]"
                    >
                      {GARDENER.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E8AEB0]/45 px-3 py-1 font-sans text-[10px] font-medium text-[#FAF2F2] hover:border-[#F0B2B6] hover:text-[#F0B2B6] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={GARDENER.contact.phoneHref}
              className={`group flex items-center justify-between rounded-2xl border border-[#E8AEB0]/28 p-4 transition-colors hover:border-[#F0B2B6] sm:p-5 ${cardBg}`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8AEB0]/20 text-[#E8AEB0]">
                  <Phone className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-wider text-[#E8AEB0]">Phone</p>
                  <p className="text-sm font-medium text-[#FAF2F2]">{GARDENER.contact.phone}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#F0B2B6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={GARDENER.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`group flex items-center justify-between rounded-2xl border border-[#E8AEB0]/28 p-4 transition-colors hover:border-[#F0B2B6] sm:p-5 ${cardBg}`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9CAA0]/20 text-[#E9CAA0]">
                  <LinkedinIcon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-sans text-[10px] uppercase tracking-wider text-[#E8AEB0]">LinkedIn</p>
                  <p className="truncate text-sm font-medium text-[#FAF2F2]">
                    {GARDENER.contact.linkedinLabel}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F0B2B6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={GARDENER.contact.github}
              target="_blank"
              rel="noreferrer"
              className={`group flex items-center justify-between rounded-2xl border border-[#E8AEB0]/28 p-4 transition-colors hover:border-[#F0B2B6] sm:p-5 ${cardBg}`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0B2B6]/20 text-[#F0B2B6]">
                  <GithubIcon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-wider text-[#E8AEB0]">GitHub</p>
                  <p className="text-sm font-medium text-[#FAF2F2]">
                    {GARDENER.contact.githubLabel}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#F0B2B6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className={`rounded-3xl border border-[#E8AEB0]/28 p-7 sm:p-9 lg:col-span-7 ${cardBg}`}>
            <p className="font-sans text-[10.5px] tracking-[0.2em] uppercase text-[#E8AEB0]">
              Botanical Postcard
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light text-[#FAF2F2]">
              Leave a Note at the Gate
            </h2>

            {receipt ? (
              <div className="mt-7 rounded-2xl border border-[#E9CAA0]/35 bg-[#1B1316] p-7 text-center">
                <p className="font-sans text-[10.5px] tracking-[0.2em] uppercase text-[#E8AEB0]">
                  Saved locally · {receipt}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-[#FAF2F2]">
                  Thank you for stopping by.
                </h3>
                <p className="font-literary mx-auto mt-2.5 max-w-md text-sm text-[#F2E2E3]/82">
                  This form is currently client-side. For direct delivery, email{' '}
                  <a
                    href={`mailto:${GARDENER.contact.email}`}
                    className="text-[#E9CAA0] underline underline-offset-4"
                  >
                    {GARDENER.contact.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="mt-5 rounded-full bg-[#B56F77] px-5 py-2 font-sans text-xs font-medium text-[#FAF2F2] hover:bg-[#F0B2B6] hover:text-[#1C1417] cursor-pointer"
                >
                  Write Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="g-name"
                      className="block font-sans text-[10.5px] font-medium uppercase tracking-wider text-[#E8AEB0]"
                    >
                      Your Name
                    </label>
                    <input
                      id="g-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-[#E8AEB0]/30 bg-[#1B1316] px-4 py-3 text-sm text-[#FAF2F2] placeholder:text-[#E8AEB0]/45 focus:border-[#F0B2B6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="g-email"
                      className="block font-sans text-[10.5px] font-medium uppercase tracking-wider text-[#E8AEB0]"
                    >
                      Return Email
                    </label>
                    <input
                      id="g-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-[#E8AEB0]/30 bg-[#1B1316] px-4 py-3 text-sm text-[#FAF2F2] placeholder:text-[#E8AEB0]/45 focus:border-[#F0B2B6] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="g-msg"
                    className="block font-sans text-[10.5px] font-medium uppercase tracking-wider text-[#E8AEB0]"
                  >
                    Message
                  </label>
                  <textarea
                    id="g-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your note here..."
                    className="mt-2 w-full resize-none rounded-xl border border-[#E8AEB0]/30 bg-[#1B1316] px-4 py-3 text-sm text-[#FAF2F2] placeholder:text-[#E8AEB0]/45 focus:border-[#F0B2B6] focus:outline-none"
                  />
                </div>

                {error && <p className="text-xs font-medium text-[#F0B2B6]">{error}</p>}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B56F77] px-7 py-3 font-sans text-xs font-medium tracking-wide text-[#FAF2F2] transition-colors hover:bg-[#F0B2B6] hover:text-[#1C1417] cursor-pointer"
                >
                  Leave Note
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
