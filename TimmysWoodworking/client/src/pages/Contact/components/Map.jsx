import { MapPin } from "lucide-react";

export default function Map() {
  return (
    <div className="mt-8">
      <div className="mb-4 flex items-center gap-2">
        <MapPin className="h-5 w-5 text-[#d4a574]" />
        <p className="text-sm font-bold uppercase tracking-wider text-[#d4a574]">
          Visit Us
        </p>
      </div>
      <h3 className="text-2xl font-bold text-gray-900">Our Workshop</h3>
      <p className="mt-2 text-gray-600">
        42 Timber Lane, Woodworking City, USA
      </p>

      <div className="mt-6 overflow-hidden rounded-lg shadow-lg border border-[#eadfd1]">
        <iframe
          width="100%"
          height="400"
          frameBorder="0"
          style={{ border: 0 }}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890123!2d-74.0059!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjEiTiA3NMKwMDAnMjEuMiJX!5e0!3m2!1sen!2sus!4v1234567890"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Timmy's Woodworking Workshop Location"
        />
      </div>

      <p className="mt-4 text-sm text-gray-600">
        📍 Open by appointment. Contact us to schedule a visit to our workshop.
      </p>
    </div>
  );
}
