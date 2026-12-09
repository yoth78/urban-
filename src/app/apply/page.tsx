'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, MapPin, ArrowRight } from 'lucide-react';
import { ACTIVE_CITIES, ALL_CITIES, UPCOMING_CITIES, isUpcomingCity } from '@/data/cities';

type PartnerType = 'vendor' | 'venue' | 'financial' | 'digital';

type FieldKind =
  | 'text'
  | 'email'
  | 'tel'
  | 'url'
  | 'number'
  | 'select'
  | 'textarea'
  | 'chips'
  | 'radio'
  | 'cities'
  | 'city';

interface FieldSpec {
  name: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  full?: boolean;
}

interface SectionSpec {
  title: string;
  fields: FieldSpec[];
}

interface FormSpec {
  label: string;
  icon: string;
  title: string;
  intro: string;
  submitLabel: string;
  sections: SectionSpec[];
}

const FORMS: Record<PartnerType, FormSpec> = {
  vendor: {
    label: 'Artisan Vendor',
    icon: '🏺',
    title: 'Artisan Vendor Application',
    intro: 'For makers who want to sell handcrafted goods at our bazaars, in the shop and inside curated gift boxes.',
    submitLabel: 'Submit Vendor Application',
    sections: [
      {
        title: 'Your Studio',
        fields: [
          { name: 'brandName', label: 'Brand / Studio Name', kind: 'text', required: true, placeholder: 'e.g. Habesha Ceramics' },
          { name: 'contactName', label: 'Maker / Founder Name', kind: 'text', required: true, placeholder: 'Full name' },
          { name: 'email', label: 'Email', kind: 'email', required: true, placeholder: 'you@studio.et' },
          { name: 'phone', label: 'Phone Number', kind: 'tel', required: true, placeholder: '+251 91 234 5678' },
          { name: 'instagram', label: 'Instagram / Website', kind: 'text', placeholder: '@yourbrand' },
          {
            name: 'yearsActive',
            label: 'Years Crafting',
            kind: 'select',
            required: true,
            options: ['Less than 1 year', '1–3 years', '3–5 years', '5+ years'],
          },
        ],
      },
      {
        title: 'Your Craft',
        fields: [
          {
            name: 'category',
            label: 'Craft Category',
            kind: 'select',
            required: true,
            options: [
              'Ceramics & Pottery',
              'Textiles & Weaving',
              'Jewelry & Accessories',
              'Candles & Fragrance',
              'Skincare & Wellness',
              'Art & Prints',
              'Leather Goods',
              'Food & Preserves',
              'Paper & Stationery',
            ],
          },
          {
            name: 'priceRange',
            label: 'Typical Price Range (ETB)',
            kind: 'select',
            required: true,
            options: ['Under 500', '500 – 1,500', '1,500 – 5,000', '5,000+'],
          },
          {
            name: 'capacity',
            label: 'Monthly Production Capacity',
            kind: 'select',
            required: true,
            options: ['Under 20 pieces', '20 – 100 pieces', '100 – 500 pieces', '500+ pieces'],
          },
          {
            name: 'channels',
            label: 'Where Would You Like to Sell?',
            kind: 'chips',
            required: true,
            options: ['Bazaar Booth', 'Online Shop', 'Gift Boxes', 'Craft Sessions / Workshops'],
            full: true,
          },
          {
            name: 'story',
            label: 'Describe your products, materials and process',
            kind: 'textarea',
            required: true,
            placeholder: 'Hand-thrown coffee cups, natural dyes, small-batch soaps…',
            full: true,
          },
        ],
      },
      {
        title: 'Where You Want to Participate',
        fields: [{ name: 'cities', label: 'Bazaar & Market Cities', kind: 'cities', required: true, full: true }],
      },
    ],
  },

  venue: {
    label: 'Venue Partner',
    icon: '🏛️',
    title: 'Venue Partner Application',
    intro: 'For galleries, hotels, cafés, parks and cultural centres that can host an Urban Finds bazaar or craft session.',
    submitLabel: 'Submit Venue Proposal',
    sections: [
      {
        title: 'The Venue',
        fields: [
          { name: 'brandName', label: 'Venue Name', kind: 'text', required: true, placeholder: 'e.g. Bishoftu Lakeside Gardens' },
          {
            name: 'venueType',
            label: 'Venue Type',
            kind: 'select',
            required: true,
            options: ['Hotel / Resort', 'Art Gallery', 'Café / Restaurant', 'Park / Garden', 'Cultural Centre', 'Shopping Mall', 'Other'],
          },
          { name: 'venueCity', label: 'City', kind: 'city', required: true },
          { name: 'address', label: 'Address / Landmark', kind: 'text', required: true, placeholder: 'Sub-city, street, nearby landmark' },
          { name: 'capacity', label: 'Guest Capacity', kind: 'number', required: true, placeholder: 'e.g. 400' },
          { name: 'boothCount', label: 'Max Vendor Booths', kind: 'number', placeholder: 'e.g. 30' },
          {
            name: 'setting',
            label: 'Setting',
            kind: 'radio',
            required: true,
            options: ['Indoor', 'Outdoor', 'Both'],
            full: true,
          },
          {
            name: 'amenities',
            label: 'Available Amenities',
            kind: 'chips',
            options: ['Electricity', 'Parking', 'Wi-Fi', 'Restrooms', 'Security', 'Sound System', 'Seating', 'Catering'],
            full: true,
          },
        ],
      },
      {
        title: 'Availability',
        fields: [
          {
            name: 'days',
            label: 'Preferred Days',
            kind: 'chips',
            required: true,
            options: ['Weekdays', 'Saturdays', 'Sundays', 'Public Holidays'],
            full: true,
          },
          {
            name: 'terms',
            label: 'Hosting Terms',
            kind: 'select',
            required: true,
            options: ['Free (co-promotion)', 'Revenue share', 'Flat rental fee', 'Open to discuss'],
          },
        ],
      },
      {
        title: 'Venue Contact',
        fields: [
          { name: 'contactName', label: 'Venue Manager', kind: 'text', required: true, placeholder: 'Full name' },
          { name: 'email', label: 'Email', kind: 'email', required: true, placeholder: 'events@venue.et' },
          { name: 'phone', label: 'Phone Number', kind: 'tel', required: true, placeholder: '+251 91 234 5678' },
          {
            name: 'story',
            label: 'Tell us about the space',
            kind: 'textarea',
            placeholder: 'Layout, foot traffic, past events hosted…',
            full: true,
          },
        ],
      },
    ],
  },

  financial: {
    label: 'Financial Partner',
    icon: '💳',
    title: 'Financial Partner Application',
    intro: 'For banks, payment providers, microfinance institutions and sponsors who want to back Ethiopian makers.',
    submitLabel: 'Submit Partnership Proposal',
    sections: [
      {
        title: 'Organization',
        fields: [
          { name: 'brandName', label: 'Organization Name', kind: 'text', required: true, placeholder: 'e.g. Rift Valley Bank' },
          {
            name: 'orgType',
            label: 'Organization Type',
            kind: 'select',
            required: true,
            options: ['Commercial Bank', 'Microfinance Institution', 'Payment / Mobile Money Provider', 'Corporate Sponsor', 'NGO / Foundation', 'Investor'],
          },
          { name: 'website', label: 'Website', kind: 'url', placeholder: 'https://' },
          { name: 'licence', label: 'Licence / Registration No.', kind: 'text', placeholder: 'Optional' },
        ],
      },
      {
        title: 'Partnership Model',
        fields: [
          {
            name: 'interests',
            label: 'Areas of Interest',
            kind: 'chips',
            required: true,
            options: ['Bazaar Sponsorship', 'Artisan Micro-loans', 'Payment Integration', 'Maker Grants', 'Equity Investment', 'Customer Rewards'],
            full: true,
          },
          {
            name: 'budget',
            label: 'Indicative Commitment (ETB)',
            kind: 'select',
            required: true,
            options: ['Under 100,000', '100,000 – 500,000', '500,000 – 2,000,000', '2,000,000+', 'Non-monetary / In-kind'],
          },
          {
            name: 'duration',
            label: 'Partnership Duration',
            kind: 'select',
            required: true,
            options: ['Single event', '6 months', '1 year', 'Multi-year'],
          },
          { name: 'cities', label: 'Cities to Support', kind: 'cities', required: true, full: true },
          {
            name: 'story',
            label: 'Objectives & proposal',
            kind: 'textarea',
            required: true,
            placeholder: 'What impact would you like to create with Urban Finds makers?',
            full: true,
          },
        ],
      },
      {
        title: 'Representative',
        fields: [
          { name: 'contactName', label: 'Full Name', kind: 'text', required: true, placeholder: 'Full name' },
          { name: 'role', label: 'Title / Role', kind: 'text', required: true, placeholder: 'e.g. Head of Partnerships' },
          { name: 'email', label: 'Work Email', kind: 'email', required: true, placeholder: 'name@organization.et' },
          { name: 'phone', label: 'Phone Number', kind: 'tel', required: true, placeholder: '+251 11 234 5678' },
        ],
      },
    ],
  },

  digital: {
    label: 'Digital Partner',
    icon: '💻',
    title: 'Digital Partner Application',
    intro: 'For delivery platforms, media houses, creators, developers and tech companies extending Urban Finds online.',
    submitLabel: 'Submit Digital Proposal',
    sections: [
      {
        title: 'Company / Creator',
        fields: [
          { name: 'brandName', label: 'Company or Creator Name', kind: 'text', required: true, placeholder: 'e.g. Addis Creative Studio' },
          {
            name: 'service',
            label: 'Partner Type',
            kind: 'select',
            required: true,
            options: ['Delivery & Logistics', 'E-commerce / Marketplace', 'Media & Publishing', 'Content Creator / Influencer', 'Software & Development', 'Photography & Video'],
          },
          { name: 'website', label: 'Website / Portfolio', kind: 'url', required: true, placeholder: 'https://' },
          { name: 'reach', label: 'Monthly Audience / Users', kind: 'select', options: ['Under 5k', '5k – 50k', '50k – 250k', '250k+'] },
          {
            name: 'platforms',
            label: 'Active Platforms',
            kind: 'chips',
            options: ['Instagram', 'TikTok', 'Telegram', 'Facebook', 'YouTube', 'Web / App'],
            full: true,
          },
        ],
      },
      {
        title: 'Collaboration',
        fields: [
          {
            name: 'collab',
            label: 'What would you like to do together?',
            kind: 'chips',
            required: true,
            options: ['Same-day Delivery', 'Product Listing / API', 'Maker Stories & Content', 'Campaign Promotion', 'Event Livestream', 'Website & App Features'],
            full: true,
          },
          { name: 'cities', label: 'Cities You Serve', kind: 'cities', required: true, full: true },
          {
            name: 'story',
            label: 'Proposal',
            kind: 'textarea',
            required: true,
            placeholder: 'Describe the integration, campaign or service you have in mind…',
            full: true,
          },
        ],
      },
      {
        title: 'Point of Contact',
        fields: [
          { name: 'contactName', label: 'Full Name', kind: 'text', required: true, placeholder: 'Full name' },
          { name: 'email', label: 'Email', kind: 'email', required: true, placeholder: 'hello@company.et' },
          { name: 'phone', label: 'Phone Number', kind: 'tel', required: true, placeholder: '+251 91 234 5678' },
        ],
      },
    ],
  },
};

const PARTNER_TYPES = Object.keys(FORMS) as PartnerType[];

type FormValues = Record<string, string | string[]>;

const inputClass =
  'w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]';

function CityBadge({ city }: { city: string }) {
  if (!isUpcomingCity(city)) return null;
  return (
    <span className="ml-1.5 text-[9px] font-bold uppercase tracking-wider text-[#C4622D] bg-[#F6EDE5] px-1.5 py-0.5 rounded">
      Soon
    </span>
  );
}

export default function ApplyPage() {
  const [partnerType, setPartnerType] = useState<PartnerType>('vendor');
  const [values, setValues] = useState<Record<PartnerType, FormValues>>({
    vendor: { cities: ['Addis Ababa'] },
    venue: {},
    financial: { cities: ['Addis Ababa'] },
    digital: { cities: ['Addis Ababa'] },
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const form = FORMS[partnerType];
  const current = values[partnerType];

  const getText = (name: string) => (typeof current[name] === 'string' ? (current[name] as string) : '');
  const getList = (name: string) => (Array.isArray(current[name]) ? (current[name] as string[]) : []);

  const setField = (name: string, value: string | string[]) => {
    setValues((prev) => ({ ...prev, [partnerType]: { ...prev[partnerType], [name]: value } }));
  };

  const toggleInList = (name: string, option: string) => {
    const list = getList(name);
    setField(name, list.includes(option) ? list.filter((o) => o !== option) : [...list, option]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Native validation covers inputs; check multi-select groups here.
    for (const section of form.sections) {
      for (const field of section.fields) {
        if (!field.required) continue;
        const missing =
          field.kind === 'chips' || field.kind === 'cities'
            ? getList(field.name).length === 0
            : getText(field.name).trim() === '';
        if (missing) {
          setError(`Please complete “${field.label}”.`);
          return;
        }
      }
    }
    setError('');
    setSubmitted(true);
  };

  const renderField = (field: FieldSpec) => {
    const label = (
      <label className="font-bold text-[#4A5D55] uppercase block mb-1.5">
        {field.label}
        {field.required && ' *'}
      </label>
    );

    switch (field.kind) {
      case 'select':
        return (
          <>
            {label}
            <select
              required={field.required}
              value={getText(field.name)}
              onChange={(e) => setField(field.name, e.target.value)}
              className={inputClass}
            >
              <option value="" disabled>
                Select…
              </option>
              {field.options!.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </>
        );

      case 'city':
        return (
          <>
            {label}
            <select
              required={field.required}
              value={getText(field.name)}
              onChange={(e) => setField(field.name, e.target.value)}
              className={inputClass}
            >
              <option value="" disabled>
                Select a city…
              </option>
              <optgroup label="Now open">
                {ACTIVE_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Coming soon">
                {UPCOMING_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </optgroup>
            </select>
          </>
        );

      case 'textarea':
        return (
          <>
            {label}
            <textarea
              rows={4}
              required={field.required}
              value={getText(field.name)}
              onChange={(e) => setField(field.name, e.target.value)}
              placeholder={field.placeholder}
              className={`${inputClass} p-3.5 leading-relaxed`}
            />
          </>
        );

      case 'radio':
        return (
          <>
            {label}
            <div className="flex flex-wrap gap-2">
              {field.options!.map((o) => {
                const on = getText(field.name) === o;
                return (
                  <button
                    key={o}
                    type="button"
                    onClick={() => setField(field.name, o)}
                    className={`px-4 py-2 rounded-full border transition-all ${
                      on
                        ? 'bg-[#1E3A2F] text-white border-[#1E3A2F] font-semibold'
                        : 'bg-white text-[#4A5D55] border-[#DDD5C8] hover:border-[#1E3A2F]'
                    }`}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
          </>
        );

      case 'chips':
        return (
          <>
            {label}
            <div className="flex flex-wrap gap-2">
              {field.options!.map((o) => {
                const on = getList(field.name).includes(o);
                return (
                  <button
                    key={o}
                    type="button"
                    onClick={() => toggleInList(field.name, o)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border transition-all ${
                      on
                        ? 'bg-[#ECF1EE] text-[#1E3A2F] border-[#1E3A2F] font-semibold'
                        : 'bg-white text-[#4A5D55] border-[#DDD5C8] hover:border-[#1E3A2F]'
                    }`}
                  >
                    {on && <Check className="w-3 h-3" />}
                    {o}
                  </button>
                );
              })}
            </div>
          </>
        );

      case 'cities': {
        const selected = getList(field.name);
        const allSelected = selected.length === ALL_CITIES.length;
        return (
          <div className="bg-white rounded-2xl border border-[#DDD5C8] p-5">
            <div className="flex items-center justify-between mb-3 gap-3">
              <span className="font-bold uppercase tracking-wider text-[#4A5D55] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C4622D]" />
                {field.label}
                {field.required && ' *'}
              </span>
              <button
                type="button"
                onClick={() => setField(field.name, allSelected ? [] : [...ALL_CITIES])}
                className="font-semibold text-[#C4622D] hover:underline shrink-0"
              >
                {allSelected ? 'Deselect All' : 'Select All Cities'}
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ALL_CITIES.map((city) => {
                const checked = selected.includes(city);
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => toggleInList(field.name, city)}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl border transition-all text-left ${
                      checked
                        ? 'bg-[#ECF1EE] border-[#1E3A2F] text-[#1E3A2F] font-semibold'
                        : 'bg-[#F7F3EE] border-[#DDD5C8] text-[#4A5D55]'
                    }`}
                  >
                    <span className="flex items-center flex-wrap">
                      {city}
                      <CityBadge city={city} />
                    </span>
                    <span
                      className={`w-4 h-4 shrink-0 rounded flex items-center justify-center ${
                        checked ? 'bg-[#1E3A2F] text-white' : 'border border-[#8A9690]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[11px] text-[#8A9690]">
              Cities marked <span className="font-bold text-[#C4622D]">Soon</span> are launching next — early applicants get priority.
            </p>
          </div>
        );
      }

      default:
        return (
          <>
            {label}
            <input
              type={field.kind}
              min={field.kind === 'number' ? 0 : undefined}
              required={field.required}
              value={getText(field.name)}
              onChange={(e) => setField(field.name, e.target.value)}
              placeholder={field.placeholder}
              className={inputClass}
            />
          </>
        );
    }
  };

  const submittedCities = (() => {
    const list = getList('cities');
    if (list.length) return list.join(', ');
    return getText('venueCity') || 'Ethiopia';
  })();

  return (
    <div className="w-full">
      {/* Intro Header */}
      <section className="bg-[#F7F3EE] pt-16 pb-12 border-b border-[#DDD5C8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="eyebrow block mb-2">BECOME A VENDOR OR PARTNER</span>
          <h1 className="text-4xl sm:text-6xl font-serif text-[#1E3A2F] mb-4">
            Share your <span className="font-script text-[#C4622D] italic lowercase text-5xl sm:text-7xl">craft</span> with the city.
          </h1>
          <p className="text-sm sm:text-base text-[#4A5D55] max-w-2xl mx-auto leading-relaxed">
            We review every application personally. Artisans, venue hosts, financial sponsors and digital partners are
            invited to collaborate in {ACTIVE_CITIES.join(', ')} — and in our next cities:{' '}
            {UPCOMING_CITIES.join(', ')}.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="bg-[#F7F3EE] rounded-3xl border border-[#DDD5C8] p-10 sm:p-14 text-center space-y-4 animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-[#ECF1EE] text-[#1E3A2F] flex items-center justify-center text-4xl mx-auto">
                {form.icon}
              </div>
              <span className="eyebrow block">APPLICATION RECEIVED</span>
              <h2 className="font-serif text-3xl text-[#1E3A2F]">
                Thank you, {getText('brandName') || getText('contactName')}!
              </h2>
              <p className="text-sm text-[#4A5D55] max-w-md mx-auto leading-relaxed">
                We have received your <strong>{form.label}</strong> application for <strong>{submittedCities}</strong>.
                Expect to hear from our team at <strong>{getText('email')}</strong> within 5 business days.
              </p>
              <div className="pt-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  Back to Home <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Partnership Type */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#4A5D55] block mb-2">
                  How would you like to partner?
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs" role="tablist">
                  {PARTNER_TYPES.map((id) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={partnerType === id}
                      onClick={() => {
                        setPartnerType(id);
                        setError('');
                      }}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        partnerType === id
                          ? 'bg-[#1E3A2F] text-white border-[#1E3A2F] font-semibold shadow-sm'
                          : 'bg-white text-[#4A5D55] border-[#DDD5C8] hover:border-[#1E3A2F]'
                      }`}
                    >
                      <div className="text-xl mb-1">{FORMS[id].icon}</div>
                      <div>{FORMS[id].label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <form
                key={partnerType}
                onSubmit={handleSubmit}
                className="bg-[#F7F3EE] rounded-3xl border border-[#DDD5C8] p-6 sm:p-10 shadow-sm space-y-8 animate-fade-in"
              >
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#1E3A2F] mb-1">{form.title}</h2>
                  <p className="text-sm text-[#4A5D55] leading-relaxed">{form.intro}</p>
                  <p className="text-xs text-[#8A9690] mt-1">All fields marked * are required.</p>
                </div>

                {form.sections.map((section) => (
                  <fieldset key={section.title} className="space-y-4">
                    <legend className="eyebrow mb-3">{section.title}</legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      {section.fields.map((field) => (
                        <div key={field.name} className={field.full ? 'sm:col-span-2' : ''}>
                          {renderField(field)}
                        </div>
                      ))}
                    </div>
                  </fieldset>
                ))}

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[#C4622D]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-4 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg transition-all"
                >
                  {form.submitLabel}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
