import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { motion } from 'framer-motion';
import { faHardHat, faHandshake, faCubes, faStar } from '@fortawesome/free-solid-svg-icons';
import SeasonalServices from '../SeasonalServices/SeasonalServices';
import LocationsInfo from '../LocationsInfo/LocationsInfo';
import ExtraServices from '../ExtraServices/ExtraServices';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import HeaderTwo from '../../components/HeaderTwo/HeaderTwo';
import HeaderThree from '../../components/HeaderThree/HeaderThree';







const servicesHeader = [
  {
    title: 'Commercial Construction',
    description:
      'As a highly established commercial construction company, EverTrust is capable of executing intricate commercial projects and design/build services. It could be an office complex, retail space, or an industrial site – we provide expandable and personalised solutions that satisfy business requirements with efficiency and perfection.',
    image: '/img_2.jpeg',
  },
  {
    title: 'Residential Construction',
    description:
      'If residential construction companies in St Louis are what you seek, EverTrust is well-equipped to provide. Custom home building, remodelling, and additions are just a few of our areas of expertise, and our home construction services reflect your personal style using the best materials and skills.',
    image: '/img_1.jpeg',
  },
  {
    title: 'Outdoor Construction Services',
    description:
      "Our services do not stop at interiors. We offer professional outdoor construction services such as patio construction, deck construction, and landscaping design to beautify your home or business property's outdoor space.",
    image: '/img_5.jpeg',
  },
  {
    title: 'Affordable Construction Services',
    description:
      "We know how important it is to stay within budget. That is why we offer affordable construction services without sacrificing quality. Our professionals offer cost-effective solutions based on each client's objectives and financial budget.",
    image: '/img_3.jpeg',
  },
];

const Header = () => {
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
      <div className='pt-35'>
        {/* Hero Section */}
        <section className="relative w-full h-[75vh] overflow-hidden text-white">
  {/* Background Image */}
  <img
    src="/home-header-img-alt.jpeg"
    alt="about page bg image"
    className="absolute inset-0 w-full h-full object-cover rounded-b-2xl"
  />

  {/* Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent rounded-b-2xl"></div>

  {/* Content Wrapper */}
  <div className="relative z-10 flex items-center justify-start h-full px-4 sm:px-6 md:px-10 lg:px-20">
    <div className="w-full max-w-full sm:max-w-xl md:max-w-3xl rounded-xl px-4 sm:px-6 md:px-8 py-6 sm:py-8 shadow-md">
      <h3 className="text-xs sm:text-sm md:text-base font-semibold mb-1 sm:mb-2">
        Welcome to Ever Trust Builders
      </h3>
      <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold leading-snug md:leading-tight mb-2 sm:mb-3">
        Best Construction Company in Saint Louis, Missouri
      </h1>
      <p className="text-xs sm:text-sm md:text-base font-medium leading-relaxed mb-4 sm:mb-6">
         EverTrust is the best commercial and residential construction company in Saint Louis, Missouri, with decades of experience working in the field. We offer construction services such as retaining walls, grading, deck construction, and more. From start to finish, our commitment to completing each project on time, within budget, and to the highest specifications makes us a top-notch alternative to local construction companies. EverTrust delivers outstanding workmanship with pride and professionalism
      </p>

      <a href="tel:+16186164671" aria-label="Call Ever Trust Builders">
        <button className="bg-white text-black font-semibold py-2.5 px-5 text-sm sm:text-base rounded-md shadow-md hover:bg-gray-200 transition">
          Call Us Now
        </button>
      </a>
    </div>
  </div>
</section>





        <HeaderTwo />



        <HeaderThree />


        {/* Header for Featured Services */}
        <section className="relative h-80 sm:h-[60vh] w-full bg-cover bg-center flex items-center justify-center text-white text-center" style={{ backgroundImage: `url('/home-header-img-1.jpg')` }}>
          <div className="absolute inset-0 bg-black/50" />
          <h2 className="relative z-10 text-3xl md:text-5xl font-bold">Our Main Construction Services</h2>
        </section>

        {/* Services List */}
        {servicesHeader.map((service, index) => {
          const isReversed = index % 2 !== 0;
          return (
            <div
              key={index}
              className={`flex flex-col md:flex-row ${isReversed ? 'md:flex-row-reverse' : ''} items-center py-12 px-4 sm:px-8 lg:px-20 gap-8 bg-white`}
            >
              <motion.div
                initial={{ x: isReversed ? 100 : -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                viewport={{ once: true }}
                className="w-full md:w-1/2"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="rounded-lg shadow-lg w-full h-auto max-h-[400px] object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ x: isReversed ? -100 : 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                viewport={{ once: true }}
                className="w-full md:w-1/2"
              >
                <h3 className="text-2xl md:text-3xl font-bold text-[#6a2226] mb-4">{service.title}</h3>
                <p className="text-gray-700 text-base md:text-lg">{service.description}</p>
              </motion.div>
            </div>
          );
        })}


        <SeasonalServices />
        <ExtraServices />
        {/* Why Choose Us */}
        <section className="py-16 bg-white text-gray-800 px-4 sm:px-6 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Why Choose EverTrust?</h2>
            <div className="grid md:grid-cols-2 gap-10">
              {[{
                icon: faHardHat,
                color: "text-yellow-600",
                title: "Proven Expertise",
                description: `Being one of the largest construction companies in St Louis, we have success and experience on our side. We've constructed everything from small residential buildings to large commercial buildings, establishing us as one of the most diversified St Louis construction contractors around.`,
              }, {
                icon: faHandshake,
                color: "text-blue-600",
                title: "Partnership-Focused",
                description: `We don't simply construct buildings—we craft relationships and take the time to work closely with our customers, staying ahead of them each step of the way. Most of our work is referral business and repeat, showing just how much faith we've gained throughout the years.`,
              }, {
                icon: faCubes,
                color: "text-green-600",
                title: "Custom Solutions",
                description: `Each project is unique. That's why we provide multiple types of construction solutions such as design/build, general contracting, and pre-engineered systems. Whether your vision is a home in your dreams or expanding your business office, our solutions are tailored to your exact requirements.`,
              }, {
                icon: faStar,
                color: "text-purple-600",
                title: "Quality & Craftsmanship",
                description: `As one of the most trusted construction companies near you, we wouldn't settle for anything less than the best also maintain the highest level of work standards, ensuring that every project we undertake reaches and exceeds industry standards.`,
              }].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 bg-[#fff8e7] p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <FontAwesomeIcon icon={item.icon} className={`text-3xl ${item.color} mt-1`} />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-700">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>





        <LocationsInfo />
      </div>
    </>
  );
};

export default Header;
