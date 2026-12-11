import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default Leaflet marker icon issues in React
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Adding a custom pin color using CSS filter or custom div icon, here we'll stick to default 
// but we can create a custom orange icon for brand fit:
const customIcon = new L.Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: markerShadow,
  shadowSize: [41, 41],
  className: 'hue-rotate-[160deg] saturate-[200%] contrast-[120%]' // roughly shifts blue to purple/orange depending on base
});

export default function Coverage() {
  const coverageData = [
    { name: 'Bandar Lampung', lat: -5.4254, lng: 105.2580 },
    { name: 'Metro', lat: -5.1135, lng: 105.3067 },
    { name: 'Pringsewu', lat: -5.3585, lng: 104.9749 },
    { name: 'Lampung Tengah', lat: -4.8398, lng: 105.2158 },
    { name: 'Lampung Selatan', lat: -5.7335, lng: 105.5898 },
    { name: 'Lampung Timur', lat: -5.0682, lng: 105.5414 },
    { name: 'Pesawaran', lat: -5.3789, lng: 105.0863 },
    { name: 'Tulang Bawang', lat: -4.4751, lng: 105.8174 }
  ];

  return (
    <section className="bg-brand-off-white p-8 lg:p-12 border-b border-brand-border">
      <div className="w-full">
        <h2 className="font-outfit font-bold text-[32px] md:text-[48px] text-brand-ink leading-tight mb-12 max-w-lg text-center md:text-left">
          Jangkauan Kami.
        </h2>
        
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Interactive Map */}
          <div className="lg:w-3/5 w-full relative h-[400px] border border-brand-ink z-0">
            <MapContainer 
              center={[-5.0500, 105.4000]} 
              zoom={8} 
              scrollWheelZoom={false} 
              className="w-full h-full z-0 relative"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {coverageData.map((city, idx) => (
                <Marker key={idx} position={[city.lat, city.lng]}>
                  <Popup>
                    <div className="font-outfit font-bold text-brand-ink">{city.name}</div>
                    <div className="font-jakarta text-xs text-brand-ink-muted">Tercover Fiber Optic</div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* City List */}
          <div className="lg:w-2/5 w-full bg-white p-8 border border-brand-ink">
            <h3 className="font-outfit font-semibold text-[24px] text-brand-ink mb-6 pb-2 border-b border-brand-ink text-center">
              Kota Tercover
            </h3>
            
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-10">
              {coverageData.map((city, ind) => (
                <div key={ind} className="flex items-center gap-3 justify-center md:justify-start">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-lime flex-shrink-0"></div>
                  <span className="font-jakarta text-[15px] text-brand-ink font-medium">{city.name}</span>
                </div>
              ))}
            </div>

            <Link to="/support" className="flex items-center justify-between w-full font-outfit font-bold text-[14px] uppercase tracking-widest text-brand-ink hover:text-brand-orange transition-colors group">
              <span>Daftarkan Kotamu</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
