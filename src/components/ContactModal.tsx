import { useState, useEffect, useRef } from 'react'
import {
  X,
  Send,
  Clock,
  Shield,
  CheckCircle2,
  Calendar,
  Upload,
  FileText,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
  preSelectedService?: string
}

const initialFormData = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  industry: '',
  service: '',
  preferredDate: '',
  preferredTime: '',
  message: '',
  newsletter: false,
}

export function ContactModal({ isOpen, onClose, preSelectedService }: ContactModalProps) {
  const [step, setStep] = useState<1 | 2>(1)
  const [formData, setFormData] = useState({
    ...initialFormData,
    service: preSelectedService || '',
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (isOpen) {
      setStep(1)
      setIsSuccess(false)
      if (preSelectedService) {
        setFormData((prev) => ({ ...prev, service: preSelectedService }))
      }
    }
  }, [isOpen, preSelectedService])

  useEffect(() => {
    if (!isOpen) return

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, isSubmitting, onClose])

  const handleNext = () => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return
    }
    setStep(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (step === 1) {
      handleNext()
      return
    }

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSuccess(true)

    setTimeout(() => {
      setIsSuccess(false)
      setStep(1)
      setFormData(initialFormData)
      setSelectedFile(null)
      onClose()
    }, 2500)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size <= 10 * 1024 * 1024) {
        setSelectedFile(file)
      } else {
        alert('File size must be less than 10MB')
      }
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  const handleRemoveFile = () => {
    setSelectedFile(null)
    const input = document.getElementById('file-upload') as HTMLInputElement | null
    if (input) input.value = ''
  }

  if (!isOpen) return null

  const inputClass =
    'w-full h-[38px] sm:h-[42px] px-3 sm:px-3.5 text-sm border border-navy/15 rounded-md focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors bg-white text-navy placeholder:text-gray-400'
  const selectClass = (value: string) =>
    `w-full h-[38px] sm:h-[42px] px-3 sm:px-3.5 pr-8 text-sm border border-navy/15 rounded-md focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors bg-white ${value ? 'text-navy' : 'text-gray-400'}`
  const labelClass = 'block text-[11px] sm:text-xs font-semibold text-navy mb-1 sm:mb-1.5'

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-3 sm:p-5 overscroll-contain"
      style={{ zIndex: 13000 }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-navy/85 backdrop-blur-sm" />

      {/* Modal Container */}
      <div
        className="relative bg-white rounded-lg shadow-2xl w-full max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-4xl max-h-[96svh] flex flex-col lg:grid lg:grid-cols-12 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ zIndex: 13001 }}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 lg:top-4 lg:right-4 p-2 text-white/80 hover:text-white hover:bg-white/10 lg:text-navy/50 lg:hover:text-navy lg:hover:bg-navy/5 rounded-full transition-colors z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Info Panel (Desktop) */}
        <div className="hidden lg:flex lg:col-span-4 bg-navy text-white p-8 flex-col justify-between">
          <div>
            <p className="text-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-3">
              Consultation
            </p>
            <h2 className="text-3xl font-serif leading-tight mb-4">
              Let's Start Your
              <span className="block text-gold italic font-light">
                Transformation
              </span>
            </h2>
            <p className="text-white/70 text-sm leading-relaxed mb-7">
              Partner with strategists who deliver quantifiable results and chart a clear path forward.
            </p>

            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <Clock className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">24-Hour Response</p>
                  <p className="text-white/60 text-xs">
                    We'll reach out within one business day
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">No-Obligation Call</p>
                  <p className="text-white/60 text-xs">
                    Free 30-minute discovery consultation
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <Shield className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Strictly Confidential</p>
                  <p className="text-white/60 text-xs">
                    Your information is kept private
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-5 mt-6">
            <p className="text-white/40 text-[10px] uppercase tracking-widest mb-2">
              Direct Contact
            </p>
            <a
              href="mailto:hello@brightpath.com"
              className="text-white hover:text-gold transition-colors text-base font-serif block"
            >
              hello@brightpath.com
            </a>
            <a
              href="tel:+14155551234"
              className="text-white/70 hover:text-gold transition-colors text-sm block mt-0.5"
            >
              +1 (415) 555-1234
            </a>
          </div>
        </div>

        {/* Mobile / Tablet Compact Header */}
        <div className="lg:hidden bg-navy text-white px-4 py-3 sm:px-6 sm:py-4 pr-12 flex-shrink-0">
          <p className="text-gold text-[10px] font-semibold tracking-[0.18em] uppercase">
            Consultation
          </p>
          <h2 className="text-lg sm:text-xl font-serif mt-0.5 leading-snug">
            Let's Start Your{' '}
            <span className="text-gold italic font-light">Transformation</span>
          </h2>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-8 p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto lg:overflow-visible flex flex-col justify-between">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center text-center py-10 sm:py-12 px-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-green-100 flex items-center justify-center mb-4 sm:mb-5">
                <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif text-navy mb-2">
                Thank You!
              </h3>
              <p className="text-gray-600 text-sm max-w-sm">
                We've received your request and will be in touch within 24 hours to schedule your consultation.
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col justify-between h-full"
            >
              {/* Header + Progress */}
              <div className="mb-3.5 sm:mb-5 lg:pr-8">
                <div className="flex items-center justify-between gap-4 mb-1.5 sm:mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-gold">
                    Step {step} of 2
                  </span>
                  <span className="text-xs text-gray-400">
                    {step === 1 ? 'Your Details' : 'Schedule & Message'}
                  </span>
                </div>
                <div className="w-full h-1 bg-navy/10 rounded-full overflow-hidden mb-3 sm:mb-4">
                  <div
                    className="h-full bg-gold transition-all duration-300"
                    style={{ width: step === 1 ? '50%' : '100%' }}
                  />
                </div>

                <h3 className="text-lg sm:text-2xl font-serif text-navy">
                  {step === 1 ? 'Tell Us About Your Needs' : 'Schedule Your Consultation'}
                </h3>
              </div>

              {/* Step 1 Fields */}
              {step === 1 && (
                <div className="space-y-2.5 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                    <div>
                      <label htmlFor="fullName" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className={labelClass}>
                        Company / Organization *
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="Enter your company name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="name@company.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        Phone Number{' '}
                        <span className="text-gray-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                    <div>
                      <label htmlFor="industry" className={labelClass}>
                        Industry / Sector *
                      </label>
                      <select
                        id="industry"
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        required
                        className={selectClass(formData.industry)}
                      >
                        <option value="" className="text-gray-400">Select your industry</option>
                        <option value="technology" className="text-navy">Technology & Software</option>
                        <option value="finance" className="text-navy">Financial Services</option>
                        <option value="healthcare" className="text-navy">Healthcare & Life Sciences</option>
                        <option value="manufacturing" className="text-navy">Manufacturing & Industrial</option>
                        <option value="retail" className="text-navy">Retail & E-commerce</option>
                        <option value="energy" className="text-navy">Energy & Utilities</option>
                        <option value="consulting" className="text-navy">Professional Services</option>
                        <option value="nonprofit" className="text-navy">Non-Profit & Government</option>
                        <option value="other" className="text-navy">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="service" className={labelClass}>
                        Service Interest *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className={selectClass(formData.service)}
                      >
                        <option value="" className="text-gray-400">Select a service</option>
                        <option value="Strategic Consulting" className="text-navy">Strategic Consulting</option>
                        <option value="Digital Transformation" className="text-navy">Digital Transformation</option>
                        <option value="Innovation Labs" className="text-navy">Innovation Labs</option>
                        <option value="multiple" className="text-navy">Multiple Services</option>
                        <option value="not-sure" className="text-navy">Not Sure Yet</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2 Fields */}
              {step === 2 && (
                <div className="space-y-3 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                    <div>
                      <label htmlFor="preferredDate" className={labelClass}>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-gold" />
                          Preferred Date
                        </span>
                      </label>
                      <input
                        type="date"
                        id="preferredDate"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="preferredTime" className={labelClass}>
                        Preferred Time
                      </label>
                      <select
                        id="preferredTime"
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className={selectClass(formData.preferredTime)}
                      >
                        <option value="" className="text-gray-400">Select time slot</option>
                        <option value="morning" className="text-navy">Morning (9:00 AM - 12:00 PM)</option>
                        <option value="afternoon" className="text-navy">Afternoon (12:00 PM - 3:00 PM)</option>
                        <option value="late-afternoon" className="text-navy">Late Afternoon (3:00 PM - 6:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Tell Us About Your Challenges *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-3.5 py-2.5 text-sm border border-navy/15 rounded-md focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors bg-white text-navy placeholder:text-gray-400 resize-none"
                      placeholder="Share your goals, timeline, or current challenges..."
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Supporting Documents{' '}
                      <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="file"
                      id="file-upload"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
                      className="hidden"
                    />
                    {selectedFile ? (
                      <div className="flex items-center justify-between gap-3 w-full px-3.5 py-2.5 border border-navy/15 rounded-md bg-gray-50/80">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-md bg-navy/5 border border-navy/10 flex items-center justify-center flex-shrink-0">
                            <FileText className="w-4 h-4 text-navy" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-navy truncate">
                              {selectedFile.name}
                            </p>
                            <p className="text-[11px] text-gray-500">
                              {formatFileSize(selectedFile.size)} • Ready to upload
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <label
                            htmlFor="file-upload"
                            className="text-xs font-medium text-navy/70 hover:text-navy px-2 py-1 rounded hover:bg-navy/5 transition-colors cursor-pointer"
                          >
                            Change
                          </label>
                          <button
                            type="button"
                            onClick={handleRemoveFile}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                            aria-label="Remove file"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label
                        htmlFor="file-upload"
                        className="flex items-center justify-between gap-3 w-full px-3.5 py-2.5 border border-dashed border-navy/25 rounded-md hover:border-gold hover:bg-gold/5 transition-colors cursor-pointer bg-gray-50/60 group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-md bg-white border border-navy/10 flex items-center justify-center flex-shrink-0 group-hover:border-gold/40 transition-colors">
                            <Upload className="w-4 h-4 text-navy/60 group-hover:text-gold transition-colors" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-navy">
                              Upload supporting file
                            </p>
                            <p className="text-[11px] text-gray-500 truncate">
                              PDF, DOC, PPT, XLS (Max 10MB)
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-navy bg-white border border-navy/15 px-3 py-1.5 rounded-md flex-shrink-0 group-hover:border-gold/50 transition-colors">
                          Browse
                        </span>
                      </label>
                    )}
                  </div>

                  <label
                    htmlFor="newsletter"
                    className="flex items-center gap-2.5 cursor-pointer pt-1"
                  >
                    <input
                      type="checkbox"
                      id="newsletter"
                      name="newsletter"
                      checked={formData.newsletter}
                      onChange={handleChange}
                      className="w-4 h-4 text-gold border-navy/20 rounded focus:ring-gold flex-shrink-0"
                    />
                    <span className="text-xs text-gray-600">
                      Subscribe to our newsletter for strategy and innovation insights.
                    </span>
                  </label>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex items-center justify-between gap-3 pt-4 sm:pt-5 mt-4 sm:mt-6 border-t border-navy/10 flex-shrink-0">
                {step === 1 ? (
                  <>
                    <p className="text-[11px] text-gray-400 hidden sm:block">
                      Free 30-min consultation • No obligation
                    </p>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-full sm:w-auto sm:ml-auto bg-navy text-white px-7 py-2.5 rounded-md hover:bg-gold hover:text-navy transition-colors duration-200 font-semibold text-sm inline-flex items-center justify-center gap-2"
                    >
                      Next Step
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      disabled={isSubmitting}
                      className="px-5 py-2.5 rounded-md border border-navy/20 text-navy hover:bg-navy/5 transition-colors font-medium text-sm inline-flex items-center gap-2 disabled:opacity-50"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 sm:flex-initial bg-navy text-white px-6 py-2.5 rounded-md hover:bg-gold hover:text-navy transition-colors duration-200 font-semibold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Schedule Consultation
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
