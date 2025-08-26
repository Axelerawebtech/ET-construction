import { useState } from "react";
import { FaTree, FaRoad, FaWater, FaTools, FaLayerGroup, FaHardHat, FaLeaf } from "react-icons/fa";

const summerServices = [
  {
    title: "Retaining Walls",
    description: "Manage erosion and enhance curb appeal with stylish, durable walls.",
    icon: <FaLayerGroup />,
  },
  {
    title: "Land Clearing",
    description: "Prepare for new development or landscaping with professional clearing.",
    icon: <FaTree />,
  },
  {
    title: "Roofing Services",
    description: "Install, repair, or maintain your roof for summer weather protection.",
    icon: <FaHardHat />,
  },
  {
    title: "Concrete Work",
    description: "Upgrade driveways, patios, and sidewalks with precision concrete work.",
    icon: <FaTools />,
  },
  {
    title: "Asphalt Services",
    description: "Smooth, long-lasting paving solutions for any surface.",
    icon: <FaRoad />,
  },
  {
    title: "Grading Services",
    description: "Soil drainage and leveling services.",
    icon: <FaRoad />,
  },
  {
    title: "Seal Coating",
    description: " Protect your asphalt surfaces by extending their life",
    icon: <FaRoad />,
  },
];

const winterServices = [
  {
    title: "Retaining Walls Construction",
    description: "Built to last for year-round dependability.",
    icon: <FaLayerGroup />,
  },
  {
    title: "Land Clearing",
    description: "Winter construction or seasonal development.",
    icon: <FaTree />,
  },
  {
    title: "Tree Services",
    description: "Pruning, removal, and storm protection.",
    icon: <FaLeaf />,
  },
  {
    title: "Grading",
    description: "Avoid water buildup and freezing problems.",
    icon: <FaWater />,
  },
  {
    title: "Landscaping Maintenance",
    description: "Outdoor spaces kept functional and neat.",
    icon: <FaLeaf />,
  },
];

export default function SeasonalConstructionServices() {
  const [activeSeason, setActiveSeason] = useState("summer");

  const toggleSeason = (season) => {
    setActiveSeason((prev) => (prev === season ? null : season));
  };

  const renderServiceCards = (services) =>
    services.map((service, index) => (
      <div
        key={index}
        className="bg-[#f4f0ec] rounded-xl shadow p-5 text-gray-700 font-medium border border-gray-200 flex items-start gap-4"
      >
        <div className="text-2xl text-[#679267] mt-1">{service.icon}</div>
        <div>
          <h3 className="text-lg font-semibold mb-1">{service.title}</h3>
          <p className="text-sm">{service.description}</p>
        </div>
      </div>
    ));

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
        Seasonal Construction Services
      </h2>
      <p className="text-center text-gray-600 mb-8 max-w-xl mx-auto">
        Rain or shine, snow or heat—EverTrust is your year-round choice for reliable construction services in St. Louis.
      </p>

      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        <button
          onClick={() => toggleSeason("summer")}
          className={`px-6 py-2 rounded-full font-semibold transition ${
            activeSeason === "summer"
              ? "bg-[#679267] text-white shadow"
              : "bg-gray-200 text-gray-800 hover:bg-[#93c572]"
          }`}
        >
          ☀️ Summer Services
        </button>
        <button
          onClick={() => toggleSeason("winter")}
          className={`px-6 py-2 rounded-full font-semibold transition ${
            activeSeason === "winter"
              ? "bg-[#679267] text-white shadow"
              : "bg-gray-200 text-gray-800 hover:bg-[#93c572]"
          }`}
        >
          ❄️ Winter Services
        </button>
      </div>

      {activeSeason && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-down">
          {activeSeason === "summer"
            ? renderServiceCards(summerServices)
            : renderServiceCards(winterServices)}
        </div>
      )}
    </div>
  );
}
