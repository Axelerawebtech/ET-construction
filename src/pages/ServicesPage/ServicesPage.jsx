import React from 'react'
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';



const summerServices = [
    {
      title: "Construction of Retaining Walls",
      description:
        "Retaining walls are the primary elements that control soil erosion and landscape shaping. Summer is our construction and repair season of functional and cosmetic retaining walls that enhance your outdoor areas. Our walls are designed to withstand the pressure of the soil as well as pressure from water while improving the design for your landscape.",
      image: "/Construction of Retaining Walls-4.png", 
    },
    {
      title: "Land Clearing",
      description:
        "No matter if you have a new development project scheduled or simply want to clear out overgrown properties, our land clearing services during summer make sure that your land is cleared of unwanted vegetation, trash, and hindrances. We handle everything from small brush sizes to big tree sizes by utilizing the most advanced technology and render your land ready for landscaping or development.",
      image: "/Land Cleaning -3.png",
    },
    {
      title: "Roofing Work",
      description:
        "EverTrust Construction provides the complete set of roofing services from installation to maintenance and repair. Our expert technicians make sure your roof is in perfect condition to provide safety and protection for your home. Need a minor repair or a total replacement? We provide quality and reliability to keep your home protected from the outside world.",
      image: "/Roofing work -1.png",
    },
    {
        title:"Grading Services",
        description:"It leaves sufficient time for grading your land during summer and making it ready for construction, landscaping, and drainage management. Our grading services stop erosion, enhance water flow, and can provide a stable base for any outdoor project so that your property is always at its best.",
        image:"/Grading Services -2.png"
    },
    {
       title:"Concrete Services",
       description:"Our concreting services can create driveways and sidewalks, patios, and foundations to be easily looked after with long-lasting and pleasant solutions for your property. It is the optimum time of the year to do new concreting or fix old surfaces since it will harden a lot faster, and with the heat, provide a more lasting result in summer.",
       image:"/Concrete Services -1.png"
    },
    {
        title:"Asphalt Services",
        description:"We specialise in asphalt services for parking lots, driveways, and other paved surfaces. Our top-notch solutions range from installing new asphalt to resurfacing existing ones, which will withstand even the busiest use and hottest summers. We find that every project that we undertake for asphalt is for durable, safe, and smooth surfaces to last for many years.",
        image:"/Asphalt Services -1.png"
     },
     {
        title:"Seal Coating",
        description:"Prevent damage inflicted on the surfaces of your asphalt due to summer sun, heat and harmful UV rays by reputable seal coating services. Seal coating prolongs the longevity of your pavements since it prevents the cracks from entering and wear-and-tear from settling in, so your asphalt will be as good as new again.",
        image:"/Seal Coating -1.png"
     }

  ];


  const winterServices = [
    {
      title: "Construction of Retaining Walls",
      description:
        "Winter can also strain the retaining walls with soil movements and water freezing and thawing. Our company has expertise in building and maintaining retaining walls that offer good structural integrity and are capable of enduring even extreme weather conditions. Both erosion control and landscaping are served well by our retaining walls, which are robust and aesthetically pleasing.",
      image: "/WinterServices - Construction of Retaining Walls -1.png", 
    },
    {
      title: "Land Clearing",
      description:
        "Winter Land Clearing Winter land clearing is carried out using specially formulated methods for dealing with frozen soil and foliage. Our land clearing will prepare your property for development or landscaping at any time of the year. We efficiently clear trees, brush, and debris so that there remains only a clean slate for future projects.",
      image: "/WinterServices - Land Clearing.png",
    },
    {
      title: "Tree Services",
      description:
        "Winter weather is destructive to trees when heavy snow and ice make branches - or occasionally entire trees - collapse suddenly. Our tree services include pruning, trimming, and removal to prevent property damage and promote healthy growth for future seasons. We also offer emergency tree removals for unexpected winter storms.",
      image: "/winterServices - Tree Services.png",
    },
    {
        title:"Grading",
        description:"Proper grading in winter ensures that there are no water pools, which would lead to problems when it melts. Land grading professionals ensure your land is levelled correctly, such that water is allowed to pass swiftly out of the land and one has saved the risk of water causing damage and erosion.",
        image:"/WinterServices - Grading.png"
    },
    {
       title:"Landscaping Services",
       description:"While most landscaping takes a winter break, we get your landscape ready for the growing season ahead. Winter cleanups, mulch installations, and plant, tree, and shrub protection are part of our landscaping services to ensure a healthy, thriving landscape in the spring.",
       image:"/WinterServices - Landscaping Services .png"
    }
  ];









const ServicesPage = () => {
  return (
    <>
      <Helmet>
              <title>Best Construction Company in Saint Louis Missouri | EverTrust</title>
              <meta
                name="description"
                content="Evertrust is a trusted construction company in Saint Louis, Missouri, providing top-quality residential and commercial construction services near you."
              />
              <meta
                name="keywords"
                content="Construction Company, Construction Company in Saint Louis
      "
              />
              <meta name="robots" content="index, follow" />
              <meta name="viewport" content="width=device-width, initial-scale=1" />
              <meta property="og:title" content="Best Construction Company in Saint Louis Missouri | EverTrust" />
              <meta property="og:description" content="Evertrust provides high-quality construction services in Saint Louis for residential and commercial projects." />
              <meta property="og:image" content="/logo-new.png" />
              <meta property="og:type" content="website" />
            </Helmet>
    <div className='pt-62 md:pt-40' >
     {/* Header Background with Title */}
     <div className="relative bg-[url('/header-img.jpg')] bg-cover bg-center h-[60vh] w-full flex items-center justify-center">
        <div className="bg-black/50 w-full h-full absolute top-0 left-0" />
        <h1 className="relative text-white text-3xl md:text-5xl font-bold z-10 text-center">
          Our Services
        </h1>
      </div>

     
        <section className="px-4 py-10 sm:px-6 lg:px-16 text-black">
  <div className="max-w-7xl mx-auto">
    <div className="flex flex-col space-y-4">
    <div className="mb-6">
  <h2 className="text-2xl sm:text-3xl font-bold text-[#6a2226]">
     Our Seasonal Services
  </h2>
  <div className="mt-2 h-1 w-15 bg-[#848058] rounded"></div> {/* Adjust width here */}
</div>
      <p className="text-xl text-gray-950">
      We, at Ever Trust Builders, realise that the requirements of your property vary with each season, and we have specialised services for winter as well as summer so that your home or business premises are always properly maintained year-round. Our special services include:
      </p>
    </div>
  </div>
</section>


        <section className="py-5 px-4 sm:px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
      <div className="mb-6">
  <h2 className="text-2xl sm:text-3xl font-bold text-[#6a2226]">
    <span className="text-[#6a2226] mr-2">1.</span> Summer Services
  </h2>
  <div className="mt-2 h-1 w-15 bg-[#848058] rounded"></div> {/* Adjust width here */}
</div>
        <p className="text-gray-600 mb-10 max-w-7xl">
          By summer, it requires upkeep and enhancement of the appearance and functionality of the property. Our services during summer will put your property in its best condition while addressing the specific challenges of the hot weather:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {summerServices.map((service, index) => (
            <div key={index} className="bg-[#E7Dcc9] rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-10 px-4 sm:px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#6a2226]">
           <span className="text-[#6a2226] mr-2">2.</span> WinterServices
        </h2>
          <div className="mt-2 h-1 w-15 bg-[#848058] rounded"></div> {/* Adjust width here */}
        </div>
        <p className="text-gray-600 mb-10 max-w-7xl">
        Your home, naturally, also requires special attention during winter to withstand the harsh winter conditions. We have winter services tailored to safeguard your property as much as improve it:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {winterServices.map((service, index) => (
            <div key={index} className="bg-[#E7Dcc9] rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
        
    </div>
   
      </>
  )
}

export default ServicesPage
