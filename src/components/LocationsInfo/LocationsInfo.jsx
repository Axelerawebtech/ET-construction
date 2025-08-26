import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// ✅ Fix broken marker icons in Leaflet
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export default function LocationsInfo() {
  return (
    <div className="w-full bg-white px-6 sm:px-10 lg:px-20 py-20">
      <div className="max-w-7xl mx-auto">

        {/* New Intro Paragraph Section */}
        <div className="bg-blue-50 border-l-4 border-[#664c28] p-6 rounded-lg shadow mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#664c28] mb-2">
            Looking for Construction Companies Near You?
          </h2>
          <p className="text-gray-700 text-base sm:text-lg mb-3">
            Stop searching—<span className="font-semibold text-[#664c28]">EverTrust</span> is your locally trusted residential and commercial construction expert. We're honoured to be one of the leading St. Louis construction companies, providing reliable and experienced services for whatever you wish to construct.
          </p>
          <p className="text-gray-700 text-base sm:text-lg">
            Do you require custom home builders in St. Louis, MO, construction services company experts, or a construction company near you that knows your objectives? <span className="font-semibold text-[#664c28]">EverTrust</span> is the company you can trust.
          </p>
        </div>

        {/* Contact Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Contact Us for Your Project
          </h2>
          <p className="text-base sm:text-lg text-gray-700">
            If you're located in any of the following regions, reach out and tell us about your project. We're ready to help!
          </p>
        </div>

        {/* Contact Form + Map Section */}
        <div className="flex flex-col md:flex-row gap-10">
          {/* Contact Form */}
          <form className="space-y-4 flex-1 max-w-xl">
            <div>
              <label className="block text-gray-700 mb-1">Name:</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Email:</label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Phone Number:</label>
              <input
                type="tel"
                placeholder="Your Phone Number"
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Project Details:</label>
              <textarea
                placeholder="Tell us about your project..."
                rows={4}
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Service Area:</label>
              <select
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                defaultValue=""
              >
                <option value="" disabled>Select City</option>
                <option value="St. Louis">St. Louis</option>
                <option value="Chesterfield">Chesterfield</option>
                <option value="Clayton">Clayton</option>
                <option value="Kirkwood">Kirkwood</option>
                <option value="O’Fallon">O’Fallon</option>
                <option value="St. Charles">St. Charles</option>
                <option value="Other">Other (please specify)</option>
              </select>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </form>

          {/* Areas We Serve + Map */}
          <div className="flex-1 space-y-4">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-2 flex items-center">
                📍 Areas We Serve
              </h3>
              <p className="text-gray-700 mb-2">
                EverTrust proudly serves St. Louis and surrounding suburbs with top-notch construction solutions:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "St. Louis",
                  "Chesterfield",
                  "Clayton",
                  "Kirkwood",
                  "O'Fallon",
                  "St. Charles",
                  "And the surrounding communities",
                ].map((location, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {location}
                  </span>
                ))}
              </div>
            </div>

            <div className="w-full h-64 rounded-xl overflow-hidden">
              <MapContainer center={[38.627, -90.1994]} zoom={10} className="h-full w-full z-0">
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                {[
                  { name: 'St. Louis', coords: [38.627, -90.1994] },
                  { name: 'Chesterfield', coords: [38.6631, -90.5771] },
                  { name: 'Clayton', coords: [38.6426, -90.3237] },
                  { name: 'Kirkwood', coords: [38.5834, -90.4068] },
                  { name: 'O’Fallon', coords: [38.8106, -90.6998] },
                  { name: 'St. Charles', coords: [38.7881, -90.4974] },
                ].map((loc, idx) => (
                  <Marker key={idx} position={loc.coords}>
                    <Popup>{loc.name}</Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
