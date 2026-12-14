import { useState, type FormEvent } from 'react';
import { CalendarCheck2, CheckCircle2, Search } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReservationResponse } from '../types';

const SEATING_TIMES = [
  '12:30 PM (Lunch)',
  '1:30 PM (Lunch)',
  '5:30 PM (Early Dinner)',
  '6:30 PM (Dinner)',
  '7:30 PM (Prime Seating)',
  '8:30 PM (Dinner)',
  '9:30 PM (Late Tasting)',
];

const GUEST_OPTIONS = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '8 Guests (Table)',
  '10+ Guests (Private Dining)',
];

function getTomorrowIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

function getTodayIsoDate(): string {
  return new Date().toISOString().split('T')[0];
}

export function ReservationSection() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(getTomorrowIsoDate);
  const [time, setTime] = useState('7:30 PM (Prime Seating)');
  const [guests, setGuests] = useState('2 Guests');
  const [specialRequests, setSpecialRequests] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ReservationResponse | null>(null);

  const [lookupCode, setLookupCode] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<ReservationResponse | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          date,
          time,
          guests,
          specialRequests,
        }),
      });

      const data = (await response.json()) as {
        reservation?: ReservationResponse;
        error?: string;
      };

      if (!response.ok || !data.reservation) {
        setError(data.error || 'Unable to confirm reservation. Please check your details.');
        return;
      }

      setConfirmed(data.reservation);
      setLookupCode(data.reservation.confirmationCode);
    } catch {
      setError('Connection error while contacting our booking server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = lookupCode.trim().toUpperCase();
    if (!cleaned) return;
    setLookupError(null);
    setLookupResult(null);
    setLookupLoading(true);

    try {
      const res = await fetch(`/api/reservations/${encodeURIComponent(cleaned)}`);
      const data = (await res.json()) as {
        reservation?: ReservationResponse;
        error?: string;
      };
      if (!res.ok || !data.reservation) {
        setLookupError(data.error || 'Reservation code not found.');
        return;
      }
      setLookupResult(data.reservation);
    } catch {
      setLookupError('Unable to check reservation right now.');
    } finally {
      setLookupLoading(false);
    }
  };

  const resetForm = () => {
    setConfirmed(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setSpecialRequests('');
  };

  return (
    <section
      id="reservations"
      className="bg-[#0B0A09] text-[#F5EFE6] py-20 sm:py-28 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Hospitality Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A461] font-medium mb-3">
              Table Reservations
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.08] text-[#FAF7F2] font-medium [text-wrap:balance]">
              Reserve Your Evening at Maison Aurelia
            </h2>

            <p className="mt-5 text-[15px] text-[#B8B0A2] leading-relaxed">
              Whether joining us for an intimate tasting menu for two, chef counter seating, or a private celebration, our maître d&apos; team prepares every table ahead of your arrival.
            </p>

            <div className="mt-8 pt-8 border-t border-white/10 space-y-5 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#C9A461]">
                  Dining Room Policy
                </p>
                <p className="mt-1.5 text-[#D8D0C3]">
                  Tables are held for 15 minutes past reservation time. Dietary accommodations are gladly prepared with advance notice.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#C9A461]">
                  Private Cellar &amp; Groups (10+)
                </p>
                <p className="mt-1.5 text-[#D8D0C3]">
                  Custom tasting progressions and dedicated sommelier service are available for celebratory parties.
                </p>
              </div>
            </div>

            {/* Existing Reservation Lookup */}
            <div className="mt-10 p-5 bg-[#13110F] border border-white/12">
              <p className="text-xs uppercase tracking-[0.15em] text-[#DFC28C] font-medium">
                Verify Existing Reservation
              </p>
              <form onSubmit={handleLookup} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  placeholder="Enter code (e.g. AUR-A1B2C3)"
                  aria-label="Reservation confirmation code"
                  className="flex-1 min-h-[42px] px-3 bg-[#0B0A09] border border-white/15 text-xs text-[#FAF7F2] placeholder:text-[#7C7367] uppercase focus:outline-none focus:border-[#C9A461]"
                />
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="min-h-[42px] px-4 inline-flex items-center gap-1.5 border border-[#C9A461]/50 text-xs font-medium text-[#DFC28C] hover:bg-[#C9A461] hover:text-[#0B0A09] transition-colors cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>{lookupLoading ? 'Checking' : 'Check'}</span>
                </button>
              </form>
              {lookupError && (
                <p className="mt-2.5 text-xs text-rose-300">{lookupError}</p>
              )}
              {lookupResult && (
                <div className="mt-3 pt-3 border-t border-white/10 text-xs text-[#D8D0C3] space-y-1">
                  <p className="text-emerald-300 font-medium">
                    Confirmed · {lookupResult.confirmationCode}
                  </p>
                  <p>
                    {lookupResult.fullName} · {lookupResult.guests}
                  </p>
                  <p className="tabular-nums text-[#A89F91]">
                    {lookupResult.date} at {lookupResult.time}
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Booking Form / Confirmed Pass */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#F7F3EC] text-[#1A1714] p-7 sm:p-10 border border-[#C9A461]/30"
          >
            {confirmed ? (
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-emerald-800">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                    Reservation Confirmed &amp; Saved
                  </span>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#6B6257]">
                    Confirmation Reference
                  </p>
                  <h3 className="mt-1 font-serif text-4xl text-[#1A1714] tabular-nums">
                    {confirmed.confirmationCode}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#1A1714]/12 text-sm">
                  <div>
                    <span className="block text-xs text-[#6B6257]">Guest Name</span>
                    <span className="font-medium text-[#1A1714]">{confirmed.fullName}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#6B6257]">Party Size</span>
                    <span className="font-medium text-[#1A1714]">{confirmed.guests}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#6B6257]">Date</span>
                    <span className="font-medium text-[#1A1714] tabular-nums">
                      {confirmed.date}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#6B6257]">Seating Time</span>
                    <span className="font-medium text-[#1A1714] tabular-nums">
                      {confirmed.time}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#6B6257]">Contact Phone</span>
                    <span className="font-medium text-[#1A1714] tabular-nums">
                      {confirmed.phone}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#6B6257]">Confirmation Email</span>
                    <span className="font-medium text-[#1A1714] break-all">
                      {confirmed.email}
                    </span>
                  </div>
                </div>

                {confirmed.specialRequests && (
                  <div className="text-sm">
                    <span className="block text-xs text-[#6B6257]">Special Requests</span>
                    <p className="mt-1 text-[#4A433B]">{confirmed.specialRequests}</p>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="min-h-[46px] px-6 py-3 bg-[#1A1714] text-[#FAF7F2] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#8A682C] transition-colors cursor-pointer"
                  >
                    Book Another Table
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#1A1714]/12 pb-4">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1714] font-medium">
                    Table Booking Request
                  </h3>
                  <CalendarCheck2 className="w-5 h-5 text-[#8A682C]" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#4A433B] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="res-name"
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] border border-[#1A1714]/20 text-sm text-[#1A1714] placeholder:text-[#8E8478] focus:outline-none focus:border-[#8A682C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#4A433B] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="res-phone"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (212) 555-0100"
                      className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] border border-[#1A1714]/20 text-sm text-[#1A1714] placeholder:text-[#8E8478] focus:outline-none focus:border-[#8A682C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#4A433B] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="res-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="guest@example.com"
                      className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] border border-[#1A1714]/20 text-sm text-[#1A1714] placeholder:text-[#8E8478] focus:outline-none focus:border-[#8A682C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#4A433B] mb-1.5"
                    >
                      Reservation Date *
                    </label>
                    <input
                      id="res-date"
                      required
                      type="date"
                      min={getTodayIsoDate()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] border border-[#1A1714]/20 text-sm text-[#1A1714] tabular-nums focus:outline-none focus:border-[#8A682C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#4A433B] mb-1.5"
                    >
                      Reservation Time *
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] border border-[#1A1714]/20 text-sm text-[#1A1714] focus:outline-none focus:border-[#8A682C]"
                    >
                      {SEATING_TIMES.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#4A433B] mb-1.5"
                    >
                      Number of Guests *
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] border border-[#1A1714]/20 text-sm text-[#1A1714] focus:outline-none focus:border-[#8A682C]"
                    >
                      {GUEST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-requests"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#4A433B] mb-1.5"
                    >
                      Special Requests
                    </label>
                    <textarea
                      id="res-requests"
                      rows={3}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Dietary allergies, anniversary celebration, chef counter preference..."
                      className="w-full p-3.5 bg-[#FAF7F2] border border-[#1A1714]/20 text-sm text-[#1A1714] placeholder:text-[#8E8478] focus:outline-none focus:border-[#8A682C]"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 border border-rose-700/35 bg-rose-50 text-xs text-rose-900"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[48px] bg-[#1A1714] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#8A682C] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? 'Confirming Reservation...' : 'Confirm Table Reservation'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
