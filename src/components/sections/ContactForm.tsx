import { useState, type FormEvent } from 'react';

interface FormLabels {
  company: string;
  country: string;
  productType: string;
  quantity: string;
  email: string;
  message: string;
  submit: string;
  submitSent: string;
}

interface ContactFormProps {
  form: FormLabels;
  endpoint: string;
}

export default function ContactForm({ form, endpoint }: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setStatus('sent');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass = 'w-full px-4 py-3 bg-brand-white/5 border border-brand-white/20 rounded-md text-brand-white placeholder-brand-mint/50 focus:outline-none focus:ring-2 focus:ring-brand-deepgreen/50 focus:border-brand-deepgreen/50 transition-colors';
  const labelClass = 'block text-sm font-medium text-brand-mint/80 mb-2';

  return (
    <div className="bg-brand-white/5 backdrop-blur-sm rounded-xl p-8 border border-brand-white/10">
      {status === 'sent' ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 flex items-center justify-center bg-brand-deepgreen/20 rounded-full mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-deepgreen">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h3 className="text-xl font-display font-bold text-brand-white mb-2">{form.submitSent}</h3>
          <p className="text-sm text-brand-mint/60">
            We'll be in touch within 24 hours.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-6 text-sm text-brand-deepgreen hover:text-brand-mint transition-colors underline underline-offset-4"
          >
            Send another inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>{form.company} *</label>
              <input type="text" name="company" required className={inputClass} placeholder="Brand / Company" />
            </div>
            <div>
              <label className={labelClass}>{form.country} *</label>
              <input type="text" name="country" required className={inputClass} placeholder="Country / Region" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>{form.productType} *</label>
              <input type="text" name="productType" required className={inputClass} placeholder="e.g. Wool sweaters" />
            </div>
            <div>
              <label className={labelClass}>{form.quantity}</label>
              <input type="text" name="quantity" className={inputClass} placeholder="e.g. 500 pcs" />
            </div>
          </div>

          <div>
            <label className={labelClass}>{form.email} *</label>
            <input type="email" name="email" required className={inputClass} placeholder="you@company.com" />
          </div>

          <div>
            <label className={labelClass}>{form.message} *</label>
            <textarea name="message" required rows={4} className={inputClass} placeholder="Tell us about your project..." />
          </div>

          {status === 'error' && (
            <div className="p-3 bg-brand-burgundy/20 border border-brand-burgundy/30 rounded-md text-sm text-brand-burgundy">
              Something went wrong. Please try again.
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full py-3.5 bg-brand-white text-brand-graphite font-medium rounded-md hover:bg-brand-mint transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              </span>
            ) : (
              form.submit
            )}
          </button>
        </form>
      )}
    </div>
  );
}
