import { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_PROFILE } from '../data/restaurantData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function RestaurantLocationMap({ quotaExceeded }: { quotaExceeded: boolean }) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  if (!MAPS_API_KEY || quotaExceeded) {
    return (
      <div className="w-full h-full min-h-[400px] bg-[#161310] border border-white/12 flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-8 h-8 text-[#C9A461] mb-3" strokeWidth={1.5} />
        <h3 className="font-serif text-2xl text-[#FAF7F2]">
          {RESTAURANT_PROFILE.brandName}
        </h3>
        <p className="mt-2 text-sm text-[#B8B0A2]">
          {RESTAURANT_PROFILE.addressLine1}, {RESTAURANT_PROFILE.addressLine2}
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${RESTAURANT_PROFILE.coordinates.lat},${RESTAURANT_PROFILE.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A461] text-[#0B0A09] text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[#DFC28C] transition-colors"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']} language="en" region="US">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={RESTAURANT_PROFILE.coordinates}
        defaultZoom={15}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={RESTAURANT_PROFILE.coordinates}
          title={RESTAURANT_PROFILE.brandName}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#C9A461"
            borderColor="#0B0A09"
            glyphColor="#0B0A09"
            scale={1.2}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="text-[#1A1714] p-1">
              <p className="font-serif text-lg font-semibold leading-tight">
                {RESTAURANT_PROFILE.brandName}
              </p>
              <p className="text-xs text-[#5E564C] mt-1">
                {RESTAURANT_PROFILE.addressLine1}
                <br />
                {RESTAURANT_PROFILE.addressLine2}
              </p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${RESTAURANT_PROFILE.coordinates.lat},${RESTAURANT_PROFILE.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-xs font-semibold text-[#8A682C] underline"
              >
                Get Directions
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </APIProvider>
  );
}

export function ContactLocationSection({ quotaExceeded }: { quotaExceeded: boolean }) {
  return (
    <section
      id="contact"
      className="bg-[#12100E] text-[#F5EFE6] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9A461] font-medium mb-3">
                Visit &amp; Concierge
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] text-[#FAF7F2] font-medium [text-wrap:balance]">
                Find Us in the Heart of SoHo
              </h2>
              <p className="mt-3 text-xs text-[#A89F91]">
                Sample flagship address &amp; contact details shown below — ready to customize with your restaurant&apos;s venue location.
              </p>

              <div className="mt-8 space-y-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#C9A461] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#A89F91]">
                      Address
                    </p>
                    <p className="mt-1 text-[#FAF7F2]">{RESTAURANT_PROFILE.addressLine1}</p>
                    <p className="text-[#B8B0A2]">{RESTAURANT_PROFILE.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#C9A461] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#A89F91]">
                      Reservations Desk
                    </p>
                    <a
                      href={RESTAURANT_PROFILE.phoneHref}
                      className="mt-1 inline-block text-[#FAF7F2] hover:text-[#DFC28C] transition-colors tabular-nums"
                    >
                      {RESTAURANT_PROFILE.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#C9A461] shrink-0 mt-1" />
                  <div className="w-full">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#A89F91]">
                      Opening Hours
                    </p>
                    <dl className="mt-2 space-y-1.5">
                      {RESTAURANT_PROFILE.hours.map((row) => (
                        <div
                          key={row.days}
                          className="flex items-center justify-between gap-4 text-xs sm:text-sm"
                        >
                          <dt className="text-[#D8D0C3]">{row.days}</dt>
                          <dd className="text-[#A89F91] tabular-nums">{row.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT_PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A461] text-[#0B0A09] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#DFC28C] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Concierge</span>
              </a>

              <a
                href={RESTAURANT_PROFILE.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 border border-white/20 text-xs font-medium tracking-wider uppercase text-[#F5EFE6] hover:border-[#C9A461] hover:text-[#DFC28C] transition-colors"
              >
                Instagram
              </a>

              <a
                href={RESTAURANT_PROFILE.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 border border-white/20 text-xs font-medium tracking-wider uppercase text-[#F5EFE6] hover:border-[#C9A461] hover:text-[#DFC28C] transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Right Interactive Google Map */}
          <div className="lg:col-span-7 h-[420px] lg:h-auto lg:min-h-[460px] border border-white/12 overflow-hidden bg-[#0B0A09]">
            <RestaurantLocationMap quotaExceeded={quotaExceeded} />
          </div>
        </div>
      </div>
    </section>
  );
}
