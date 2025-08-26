import { FaMountain, FaWater, FaHammer, FaHome } from "react-icons/fa";

const HeaderTwo = () => {
  const services = [
    {
      icon: <FaMountain size={24} />,
      title: "Retaining Walls",
      description:
        "Our retaining walls combine functionality with beauty. They're engineered to stop erosion and water runoff, safeguarding your landscape from deterioration and giving structure and aesthetic appeal to your landscape. Constructed of superior materials, they're durable and increase the curb appeal of your property.",
    },
    {
      icon: <FaWater size={24} />,
      title: "Grading and Drainage",
      description:
        "Our grading and drainage services are intended to protect your property from water damage. We grade your ground and put in sufficient drainage to prevent erosion and flooding, enhancing the usability of your outdoor space. We will handle it so that you can have a solid foundation for your property.",
    },
    {
      icon: <FaHammer size={24} />,
      title: "Deck and Patio Construction",
      description:
        "Add beauty to your outdoor living area with custom patios and decks by EverTrust Construction. Entertain or relax in style, with outdoor rooms that we create and construct to your own personal sense of style. We construct a space that flows perfectly into your home and suits your lifestyle requirements perfectly.",
    },
    {
      icon: <FaHome size={24} />,
      title: "Roofing Services",
      description:
        "EverTrust Construction provides the complete set of roofing services from installation to maintenance and repair. Our expert technicians make sure your roof is in perfect condition to provide safety and protection for your home. Need a minor repair or a total replacement? We provide quality and reliability to keep your home protected from the outside world.",
    },
  ];

  return (
    <section className="p-6 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className=" rounded-lg p-6 flex gap-4 items-start shadow-lg"
          >
            {/* Circular Icon */}
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
              {service.icon}
            </div>

            {/* Text Content */}
            <div>
              <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
              <p className="text-sm text-gray-700">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeaderTwo;
