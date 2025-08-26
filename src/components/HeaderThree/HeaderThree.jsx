import Image1 from '../../../public/img_1.jpeg';
import Image2 from '../../../public/img_2.jpeg';
import { Link } from 'react-router-dom';
const HeaderThree = () => {
  return (
    <section className="py-12 px-6 md:px-16 bg-[#fff8e7] w-full mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
        {/* Left Text Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Residential & Commercial Construction Company in St Louis, Missouri
          </h2>
          <p className="text-gray-700 mb-4">
            With over 32 years of experience and over 100 projects successfully delivered, EverTrust is a prominent name among construction companies in St Louis. We are not just famous for creating impeccable buildings, but also for creating lasting relationships with our clients.
          </p>
          <p className="text-gray-700 mb-4">
            As a full-service construction company in Missouri, we believe that every project is unique. We engage hand-in-hand with our customers, from the consultation stage to project delivery, to achieve their dream, without sacrificing timelines, budget, and high quality.
          </p>
          <p className="text-gray-700 mb-6">
            EverTrust, being one of the most reliable construction companies in Saint Louis, MO, has seen over 100 successful projects on the premise of customer satisfaction, reliability, and quality built on a reputation. From the ground up to finish the build, we commit each project to on-time completion on budget and the best specifications, rendering us a high-end option for local construction companies closest to you.
          </p>
          <Link to='/recent-construction-works'><button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded shadow">
            Browse Our Projects
          </button></Link>
        </div>

        {/* Right Image Stack */}
        <div className="relative w-full max-w-md mx-auto overflow-visible">
          <img
            src={Image1}
            alt="Workspace"
            className="w-full max-w-full rounded-lg shadow-lg relative z-10"
          />
          <img
            src={Image2}
            alt="Construction"
            className="w-4/5 lg:w-3/5 max-w-full absolute bottom-0 right-0 rounded-lg shadow-xl border-4 border-white transform translate-x-6 translate-y-6 lg:translate-x-10 lg:translate-y-10 z-20"
          />
        </div>
      </div>
    </section>
  );
};

export default HeaderThree;
