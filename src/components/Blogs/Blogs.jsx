import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';



const Blogs = () => {
  const blogData = [
    {
      title: 'How to Select the Right Building Materials for Your Project',
      description: 'Choosing the right building materials is the most important thing you...',
      image: '/blog-one-img.jpg',
      link: '/how-to-select-the-right-building-materials-for-your-project'
    },
    {
      title: 'Understanding the Construction Timeline: What to Expect and When',
      description: 'Initiating a construction project—be it your dream house or the launch of a new commercial venture—is ...',
      image: '/blog-two-img.png',
      link: '/understanding-the-construction-timeline-what-to-expect-and-when'
    },
    // Add more blogs as needed
  ];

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
    <div className="bg-white min-h-screen py-20 px-4 sm:px-6 lg:px-8 pt-45">
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-12">Blogs</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {blogData.map((blog, index) => (
          <Link
            to={blog.link}
            key={index}
            className="flex flex-col bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden min-h-[300px]"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-2 flex flex-col flex-grow">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">{blog.title}</h2>
              <p className="text-sm text-gray-600 ">{blog.description}</p>
              <span className="text-blue-600  font-medium">Read More →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
    </>
  );
};

export default Blogs;
