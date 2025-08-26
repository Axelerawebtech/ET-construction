import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ExtraServices = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="bg-[#fff8e7] px-6 sm:px-10 lg:px-20 py-20 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight border-4 border-white inline-block px-6 py-4 rounded-xl">
            What's new for you <br />
            in <span className="text-blue-500">Construction?</span>
          </h2>
        </div>

        {/* Row 1 */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-20">
          {/* Text Block */}
          <div className="flex-1 bg-white p-6 sm:p-8 rounded-2xl shadow-md" data-aos="fade-right">
            <h3 >
              <span className="text-green-500 text-2xl font-semibold block mb-2">
                🌿 Eco-Friendly Construction Options
              </span>
            
            </h3>
            <p className="text-lg text-black">  At EverTrust, we offer sustainable green construction solutions—from energy-efficient materials to low-impact site clearing. Whether you're building a new home or upgrading a commercial space, we merge innovation and environmental responsibility without compromising on durability.</p>
          </div>

          {/* Image with white frame */}
          <div className="flex-1 flex justify-center" data-aos="fade-left">
            <div className="p-2 border-[12px] border-white bg-white shadow-xl rounded-lg">
              <img
                src="/extra-services-img-1.png"
                alt="Eco-Friendly Construction"
                className="w-[280px] h-[380px] object-cover rounded-md"
              />
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Text Block */}
          <div className="flex-1 bg-white p-6 sm:p-8 rounded-2xl shadow-md" data-aos="fade-right" data-aos-delay="200">
            <h3 >
              <span className="text-yellow-400 text-2xl font-semibold block mb-2">
                🛠️ Emergency Repair Services
              </span>
              
            </h3>
            <p className="text-lg text-black">When disaster strikes, EverTrust is ready 24/7. From emergency roof repairs and storm damage cleanups to erosion control, our rapid-response crew ensures your property is restored swiftly and safely with dependable craftsmanship.</p>
          </div>

          {/* Image with white frame */}
          <div className="flex-1 flex justify-center" data-aos="fade-left" data-aos-delay="200">
            <div className="p-2 border-[12px] border-white bg-white shadow-xl rounded-lg">
              <img
                src="/extra-services-img-2.png"
                alt="Emergency Repairs"
                className="w-[420px] h-[250px] object-cover rounded-md"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExtraServices;
