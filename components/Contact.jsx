import { useEffect, useState } from 'react'
import { Mail, Copy, Check, Code2, Globe } from 'lucide-react'
import portfolioData from '../data/portfolioData'

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('idle')

  useEffect(() => {
    if (copyStatus === 'idle') return

    const timer = setTimeout(() => {
      setCopyStatus('idle')
    }, 2500)

    return () => clearTimeout(timer)
  }, [copyStatus])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(
        portfolioData.email
      )

      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-card">
          <h2 className="section-title">
            Get In Touch
          </h2>

          <p className="section-description">
            Feel free to contact me for collaborations,
            opportunities, or questions.
          </p>

          <a
            className="contact-email"
            href={`mailto:${portfolioData.email}`}
          >
            {portfolioData.email}
          </a>

          <div className="contact-actions">
            <a
              href={`mailto:${portfolioData.email}`}
              className="button button-primary"
            >
              <Mail size={18} />
              Send Email
            </a>

            <button
              type="button"
              className="button button-secondary"
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check size={18} />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={18} />
                  Copy Email
                </>
              )}
            </button>
          </div>

          <div aria-live="polite">
            {copyStatus === 'error' && (
              <p className="copy-error">
                Please copy the email address manually.
              </p>
            )}

            {copyStatus === 'copied' && (
              <p className="copy-error">
                Email copied to clipboard.
              </p>
            )}
          </div>

          <div className="social-links">
            <a
              href={portfolioData.githubUrl}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Code2 size={20} />
              GitHub
            </a>

            <a
              href={portfolioData.linkedinUrl}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Globe size={20} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}