import { CheckCircle2, Download, FileText, Link2, RotateCcw, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import {
  downloadActiveResume,
  getResumeMetadata,
  resetResumeToDefault,
  saveLinkedResumeUrl,
  saveUploadedResumePdf,
  type ResumeMetadata,
} from '../utils/resumeStorage';

export function ResumeSection() {
  const [resumeMeta, setResumeMeta] = useState<ResumeMetadata>(() => getResumeMetadata());
  const [manageOpen, setManageOpen] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setResumeMeta(getResumeMetadata());
  }, []);

  const handleDownload = async () => {
    setDownloading(true);
    setErrorMessage(null);
    try {
      await downloadActiveResume();
    } catch {
      setErrorMessage('Unable to download the resume PDF right now. Please try again.');
    } finally {
      window.setTimeout(() => setDownloading(false), 300);
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);
    setStatusMessage(null);

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMessage('Please select a valid PDF (.pdf) file.');
      return;
    }

    try {
      const updated = await saveUploadedResumePdf(file);
      setResumeMeta(updated);
      setStatusMessage(`Uploaded "${updated.fileName}" and linked it to Download Resume.`);
    } catch {
      setErrorMessage('Could not store the PDF file in browser storage.');
    } finally {
      event.target.value = '';
    }
  };

  const handleUrlSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmed = urlInput.trim();
    if (!trimmed) {
      setErrorMessage('Please enter a valid PDF URL.');
      return;
    }

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        setErrorMessage('URL must start with https:// or http://.');
        return;
      }
      const updated = await saveLinkedResumeUrl(trimmed);
      setResumeMeta(updated);
      setUrlInput('');
      setStatusMessage('Linked your hosted PDF URL to Download Resume.');
    } catch {
      setErrorMessage('Please enter a valid full URL (e.g., https://example.com/resume.pdf).');
    }
  };

  const handleReset = async () => {
    const restored = await resetResumeToDefault();
    setResumeMeta(restored);
    setErrorMessage(null);
    setStatusMessage('Restored the built-in formatted PDF resume.');
  };

  return (
    <section
      id="resume"
      className="border-t border-[#12203B]/10 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[#12203B]/10 bg-[#FAF8F4] p-7 sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#574986]">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>08. Resume</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12203B] sm:text-4xl">
                Curriculum Vitae &amp; Academic Record
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#42506B]">
                Download a structured PDF summary of {PORTFOLIO_PROFILE.fullName}&apos;s
                education, technical stack, projects, leadership experience, and
                certifications.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#574986]">
                <span>Active file: {resumeMeta.fileName}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {resumeMeta.type === 'uploaded'
                    ? 'Custom PDF Uploaded'
                    : resumeMeta.type === 'linked'
                      ? 'External PDF Linked'
                      : 'Built-in Formatted PDF'}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#12203B] px-5 py-2.5 text-sm font-medium text-[#FAF8F4] whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#1D3158] disabled:opacity-60"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {downloading ? 'Downloading...' : 'Download Resume'}
              </button>

              <button
                type="button"
                onClick={() => setManageOpen((prev) => !prev)}
                aria-expanded={manageOpen}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#12203B]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#12203B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EFEBF9]"
              >
                <Upload className="h-4 w-4 text-[#574986]" aria-hidden="true" />
                {manageOpen ? 'Close PDF Settings' : 'Upload / Link PDF'}
              </button>
            </div>
          </div>

          {/* Owner Resume Upload / Link Drawer */}
          {manageOpen && (
            <div className="mt-8 border-t border-[#12203B]/10 pt-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Upload PDF from device */}
                <div className="rounded-xl border border-[#12203B]/10 bg-white p-5">
                  <h3 className="text-sm font-semibold text-[#12203B]">
                    Upload PDF Resume
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#42506B]">
                    Attach your actual PDF resume from your device. It will be stored in
                    this browser and served when visitors click Download Resume.
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                    aria-label="Upload PDF resume file"
                  />
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#EFEBF9] px-4 py-2 text-xs font-semibold text-[#12203B] transition-colors duration-150 hover:bg-[#E2DAF5]"
                    >
                      <Upload className="h-3.5 w-3.5 text-[#574986]" aria-hidden="true" />
                      Choose PDF File
                    </button>

                    {resumeMeta.type !== 'generated' && (
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#42506B] transition-colors duration-150 hover:bg-[#FAF8F4] hover:text-[#12203B]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Reset to Default
                      </button>
                    )}
                  </div>
                </div>

                {/* Link external hosted PDF URL */}
                <form
                  onSubmit={handleUrlSubmit}
                  className="rounded-xl border border-[#12203B]/10 bg-white p-5"
                >
                  <h3 className="text-sm font-semibold text-[#12203B]">
                    Link Hosted PDF URL
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#42506B]">
                    Alternatively, link a direct hosted PDF URL (e.g., cloud storage or
                    GitHub link).
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                    <input
                      type="url"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="https://example.com/saranya-resume.pdf"
                      aria-label="Hosted PDF resume URL"
                      className="min-h-[40px] flex-1 rounded-lg border border-[#12203B]/20 bg-[#FAF8F4] px-3 py-2 text-xs text-[#12203B] placeholder:text-[#42506B]/60"
                    />
                    <button
                      type="submit"
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#12203B] px-4 py-2 text-xs font-medium text-[#FAF8F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D3158]"
                    >
                      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Save Link
                    </button>
                  </div>
                </form>
              </div>

              {statusMessage && (
                <p
                  role="status"
                  className="mt-4 flex items-center gap-2 text-xs font-medium text-[#12203B]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#574986]" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </p>
              )}

              {errorMessage && (
                <p role="alert" className="mt-4 text-xs font-medium text-[#9B1C1C]">
                  {errorMessage}
                </p>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
