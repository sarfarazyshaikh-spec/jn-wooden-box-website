import { useState, useRef } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Copy,
  Check,
  Upload,
  X,
  Phone,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BUSINESS, buildWhatsAppUrl } from '../data/siteConfig';

type DimensionUnit = 'Inches' | 'Feet' | 'Millimetres';

interface QuotationFormState {
  customerName: string;
  companyName: string;
  mobileNumber: string;
  email: string;
  productRequired: string;
  boxLength: string;
  boxWidth: string;
  boxHeight: string;
  unit: DimensionUnit;
  approximateWeight: string;
  quantity: string;
  deliveryLocation: string;
  additionalRequirements: string;
}

interface QuotationFormProps {
  defaultProduct?: string;
  idPrefix?: string;
}

export function QuotationForm({ defaultProduct = '', idPrefix = 'quote' }: QuotationFormProps) {
  const [form, setForm] = useState<QuotationFormState>({
    customerName: '',
    companyName: '',
    mobileNumber: '',
    email: '',
    productRequired: defaultProduct || 'Wooden Packing Boxes',
    boxLength: '',
    boxWidth: '',
    boxHeight: '',
    unit: 'Inches',
    approximateWeight: '',
    quantity: '',
    deliveryLocation: '',
    additionalRequirements: '',
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof QuotationFormState | 'file', string>>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const productOptions = [
    ...PRODUCTS.map((p) => p.title),
    'Custom / Bulk Industrial Order',
  ];

  function updateField<K extends keyof QuotationFormState>(field: K, value: QuotationFormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setSelectedFile(null);
      return;
    }

    const maxBytes = 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      setErrors((prev) => ({ ...prev, file: 'Please select a file smaller than 10 MB.' }));
      e.target.value = '';
      setSelectedFile(null);
      return;
    }

    setErrors((prev) => {
      const next = { ...prev };
      delete next.file;
      return next;
    });
    setSelectedFile(file);
  }

  function removeFile() {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof QuotationFormState, string>> = {};

    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your name.';
    }

    const digitsOnly = form.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.mobileNumber = 'Enter a valid 10-digit mobile number.';
    }

    if (form.email.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
      if (!emailOk) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!form.productRequired) {
      nextErrors.productRequired = 'Select the product you require.';
    }

    const dims: { key: 'boxLength' | 'boxWidth' | 'boxHeight'; label: string }[] = [
      { key: 'boxLength', label: 'Length' },
      { key: 'boxWidth', label: 'Width' },
      { key: 'boxHeight', label: 'Height' },
    ];
    for (const dim of dims) {
      const val = form[dim.key].trim();
      if (val && (Number.isNaN(Number(val)) || Number(val) <= 0)) {
        nextErrors[dim.key] = `${dim.label} must be a positive number.`;
      }
    }

    if (!form.quantity.trim() || Number.isNaN(Number(form.quantity)) || Number(form.quantity) < 1) {
      nextErrors.quantity = 'Enter a required quantity of at least 1.';
    }

    if (!form.deliveryLocation.trim()) {
      nextErrors.deliveryLocation = 'Please enter your delivery city or area.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function composeEnquiryMessage(): string {
    const dimensionsLine =
      form.boxLength.trim() || form.boxWidth.trim() || form.boxHeight.trim()
        ? `${form.boxLength.trim() || '-'} × ${form.boxWidth.trim() || '-'} × ${form.boxHeight.trim() || '-'} ${form.unit}`
        : 'Not specified';

    const lines = [
      'Hello J N Wooden Box, I would like a quotation for the following requirement:',
      '',
      `Name: ${form.customerName.trim()}`,
      form.companyName.trim() ? `Company: ${form.companyName.trim()}` : null,
      `Mobile: ${form.mobileNumber.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Product Required: ${form.productRequired}`,
      `Box Dimensions (L × W × H): ${dimensionsLine}`,
      form.approximateWeight.trim() ? `Approximate Weight: ${form.approximateWeight.trim()}` : null,
      `Quantity Required: ${form.quantity.trim()}`,
      `Delivery Location: ${form.deliveryLocation.trim()}`,
      form.additionalRequirements.trim()
        ? `Additional Requirements: ${form.additionalRequirements.trim()}`
        : null,
      selectedFile
        ? `Product Image / Drawing to Attach: ${selectedFile.name} (I will attach this file in WhatsApp)`
        : null,
    ].filter(Boolean);

    return lines.join('\n');
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) {
      return;
    }
    const msg = composeEnquiryMessage();
    setSubmittedMessage(msg);
    setCopied(false);
  }

  async function handleCopySummary() {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm rounded-md bg-[#FAF8F4] border text-[#131614] placeholder:text-[#868178] transition-all focus:bg-[#FFFFFF] focus:border-[#0F2B21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A252]/60';

  if (submittedMessage) {
    const whatsappHref = buildWhatsAppUrl(submittedMessage);
    return (
      <div className="bg-[#FFFFFF] border border-[#E2DDD3] rounded-xl surface-panel p-6 sm:p-9 space-y-6">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#0F2B21] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-[#DEC07B]" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-bold text-[#0F2B21]">
              Quotation Enquiry Ready to Send
            </h3>
            <p className="text-sm text-[#3A403D] leading-relaxed">
              Your details have been validated and formatted below. This static website does not connect to an email
              server directly, so please tap <strong>Send Enquiry on WhatsApp</strong> to deliver your complete
              requirement straight to our Mira Road East workshop, or call us directly.
            </p>
          </div>
        </div>

        <pre className="bg-[#F3F0EA] border border-[#E2DDD3] rounded-lg p-5 text-xs sm:text-sm text-[#131614] whitespace-pre-wrap font-sans leading-relaxed">
          {submittedMessage}
        </pre>

        {selectedFile && (
          <div className="flex items-start gap-2.5 bg-[#F0EAE0] border border-[#DCCFB9] rounded-lg p-3.5 text-xs sm:text-sm text-[#131614]">
            <AlertCircle className="w-4 h-4 text-[#754E2A] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              WhatsApp web links cannot attach local files automatically. After WhatsApp opens, please attach{' '}
              <strong>{selectedFile.name}</strong> from your device.
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-semibold btn-forest"
          >
            <MessageCircle className="w-4 h-4 text-[#DEC07B]" aria-hidden="true" />
            Send Enquiry on WhatsApp
          </a>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-sm font-semibold border border-[#0F2B21] text-[#0F2B21] hover:bg-[#F3F0EA] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Copied Summary
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copy Details
              </>
            )}
          </button>

          <a
            href={BUSINESS.primaryPhoneHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-sm font-semibold border border-[#E2DDD3] text-[#131614] hover:border-[#0F2B21] transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#754E2A]" aria-hidden="true" />
            Call {BUSINESS.primaryPhoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmittedMessage(null)}
          className="text-sm font-medium text-[#754E2A] hover:text-[#0F2B21] underline underline-offset-4 cursor-pointer"
        >
          Edit enquiry details
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] border border-[#E2DDD3] rounded-xl surface-panel p-6 sm:p-9 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${idPrefix}-name`} className="block text-sm font-semibold text-[#131614] mb-1.5">
            Customer Name <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            value={form.customerName}
            onChange={(e) => updateField('customerName', e.target.value)}
            placeholder="Full name"
            className={`${inputBase} ${errors.customerName ? 'border-[#9E2A2B]' : 'border-[#D8D2C6]'}`}
            aria-invalid={Boolean(errors.customerName)}
          />
          {errors.customerName && (
            <p className="mt-1 text-xs text-[#9E2A2B]">{errors.customerName}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-company`} className="block text-sm font-semibold text-[#131614] mb-1.5">
            Company Name
          </label>
          <input
            id={`${idPrefix}-company`}
            type="text"
            autoComplete="organization"
            value={form.companyName}
            onChange={(e) => updateField('companyName', e.target.value)}
            placeholder="Factory or organization name"
            className={`${inputBase} border-[#D8D2C6]`}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-mobile`} className="block text-sm font-semibold text-[#131614] mb-1.5">
            Mobile Number <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id={`${idPrefix}-mobile`}
            type="tel"
            autoComplete="tel"
            value={form.mobileNumber}
            onChange={(e) => updateField('mobileNumber', e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className={`${inputBase} tabular-nums ${errors.mobileNumber ? 'border-[#9E2A2B]' : 'border-[#D8D2C6]'}`}
            aria-invalid={Boolean(errors.mobileNumber)}
          />
          {errors.mobileNumber && (
            <p className="mt-1 text-xs text-[#9E2A2B]">{errors.mobileNumber}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className="block text-sm font-semibold text-[#131614] mb-1.5">
            Email Address
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="name@company.com"
            className={`${inputBase} ${errors.email ? 'border-[#9E2A2B]' : 'border-[#D8D2C6]'}`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.email}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-product`} className="block text-sm font-semibold text-[#131614] mb-1.5">
            Product Required <span className="text-[#9E2A2B]">*</span>
          </label>
          <select
            id={`${idPrefix}-product`}
            value={form.productRequired}
            onChange={(e) => updateField('productRequired', e.target.value)}
            className={`${inputBase} ${errors.productRequired ? 'border-[#9E2A2B]' : 'border-[#D8D2C6]'}`}
          >
            {productOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="space-y-3 pt-1">
        <legend className="text-sm font-semibold text-[#131614]">
          Box Dimensions <span className="text-[#6B675E] font-normal">(optional, helps speed up quotation)</span>
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label htmlFor={`${idPrefix}-length`} className="block text-xs text-[#525654] mb-1">
              Box Length
            </label>
            <input
              id={`${idPrefix}-length`}
              type="number"
              min="0"
              step="any"
              value={form.boxLength}
              onChange={(e) => updateField('boxLength', e.target.value)}
              placeholder="L"
              className={`${inputBase} tabular-nums ${errors.boxLength ? 'border-[#9E2A2B]' : 'border-[#D8D2C6]'}`}
            />
            {errors.boxLength && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.boxLength}</p>}
          </div>
          <div>
            <label htmlFor={`${idPrefix}-width`} className="block text-xs text-[#525654] mb-1">
              Box Width
            </label>
            <input
              id={`${idPrefix}-width`}
              type="number"
              min="0"
              step="any"
              value={form.boxWidth}
              onChange={(e) => updateField('boxWidth', e.target.value)}
              placeholder="W"
              className={`${inputBase} tabular-nums ${errors.boxWidth ? 'border-[#9E2A2B]' : 'border-[#D8D2C6]'}`}
            />
            {errors.boxWidth && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.boxWidth}</p>}
          </div>
          <div>
            <label htmlFor={`${idPrefix}-height`} className="block text-xs text-[#525654] mb-1">
              Box Height
            </label>
            <input
              id={`${idPrefix}-height`}
              type="number"
              min="0"
              step="any"
              value={form.boxHeight}
              onChange={(e) => updateField('boxHeight', e.target.value)}
              placeholder="H"
              className={`${inputBase} tabular-nums ${errors.boxHeight ? 'border-[#9E2A2B]' : 'border-[#D8D2C6]'}`}
            />
            {errors.boxHeight && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.boxHeight}</p>}
          </div>
          <div>
            <label htmlFor={`${idPrefix}-unit`} className="block text-xs text-[#525654] mb-1">
              Dimensions Unit
            </label>
            <select
              id={`${idPrefix}-unit`}
              value={form.unit}
              onChange={(e) => updateField('unit', e.target.value as DimensionUnit)}
              className={`${inputBase} border-[#D8D2C6]`}
            >
              <option value="Inches">Inches</option>
              <option value="Feet">Feet</option>
              <option value="Millimetres">Millimetres</option>
            </select>
          </div>
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor={`${idPrefix}-weight`} className="block text-sm font-semibold text-[#131614] mb-1.5">
            Approximate Weight
          </label>
          <input
            id={`${idPrefix}-weight`}
            type="text"
            value={form.approximateWeight}
            onChange={(e) => updateField('approximateWeight', e.target.value)}
            placeholder="e.g. 450 kg"
            className={`${inputBase} border-[#D8D2C6]`}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-quantity`} className="block text-sm font-semibold text-[#131614] mb-1.5">
            Quantity Required <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id={`${idPrefix}-quantity`}
            type="number"
            min="1"
            step="1"
            value={form.quantity}
            onChange={(e) => updateField('quantity', e.target.value)}
            placeholder="e.g. 10"
            className={`${inputBase} tabular-nums ${errors.quantity ? 'border-[#9E2A2B]' : 'border-[#D8D2C6]'}`}
            aria-invalid={Boolean(errors.quantity)}
          />
          {errors.quantity && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.quantity}</p>}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-location`} className="block text-sm font-semibold text-[#131614] mb-1.5">
            Delivery Location <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id={`${idPrefix}-location`}
            type="text"
            value={form.deliveryLocation}
            onChange={(e) => updateField('deliveryLocation', e.target.value)}
            placeholder="e.g. Andheri / Thane"
            className={`${inputBase} ${errors.deliveryLocation ? 'border-[#9E2A2B]' : 'border-[#D8D2C6]'}`}
            aria-invalid={Boolean(errors.deliveryLocation)}
          />
          {errors.deliveryLocation && (
            <p className="mt-1 text-xs text-[#9E2A2B]">{errors.deliveryLocation}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-notes`} className="block text-sm font-semibold text-[#131614] mb-1.5">
          Additional Requirements
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          rows={3}
          value={form.additionalRequirements}
          onChange={(e) => updateField('additionalRequirements', e.target.value)}
          placeholder="Specify plywood vs solid wood preference, internal blocking, forklift base, timeline, or bulk schedule."
          className={`${inputBase} border-[#D8D2C6] resize-y`}
        />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-file`} className="block text-sm font-semibold text-[#131614] mb-1.5">
          Upload Product Image or Drawing
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={fileInputRef}
            id={`${idPrefix}-file`}
            type="file"
            accept="image/*,.pdf,.dwg,.dxf"
            onChange={handleFileChange}
            className="sr-only"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium border border-[#D8D2C6] bg-[#FAF8F4] text-[#131614] hover:border-[#0F2B21] hover:bg-[#F3F0EA] transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4 text-[#754E2A]" aria-hidden="true" />
            Choose File
          </button>

          {selectedFile ? (
            <div className="inline-flex items-center gap-2 rounded-md text-xs sm:text-sm text-[#0F2B21] bg-[#F0EAE0] px-3 py-2 border border-[#DCCFB9]">
              <span className="max-w-[200px] truncate">{selectedFile.name}</span>
              <span className="text-[#6B675E] tabular-nums">
                ({(selectedFile.size / 1024).toFixed(0)} KB)
              </span>
              <button
                type="button"
                onClick={removeFile}
                aria-label="Remove selected file"
                className="text-[#525654] hover:text-[#9E2A2B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <span className="text-xs text-[#6B675E]">
              JPG, PNG, or PDF (max 10 MB). Attach directly inside WhatsApp after opening your summary.
            </span>
          )}
        </div>
        {errors.file && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.file}</p>}
      </div>

      <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E2DDD3]">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md text-sm font-semibold btn-forest cursor-pointer whitespace-nowrap"
        >
          Request a Quotation
          <ArrowRight className="w-4 h-4 text-[#DEC07B]" aria-hidden="true" />
        </button>
        <p className="text-xs text-[#525654] leading-relaxed sm:max-w-xs sm:text-right">
          Validates your enquiry and prepares a prefilled WhatsApp message to {BUSINESS.primaryPhoneDisplay}.
        </p>
      </div>
    </form>
  );
}
