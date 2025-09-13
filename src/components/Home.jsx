import React from 'react';
import SplitText from './SplitText';
import DotGrid from "../DotGrid";
import { FaServer, FaShieldAlt, FaCogs, FaCertificate, FaHands, FaUser ,FaTrophy,FaScrewdriver,FaNetworkWired,FaCarBattery } from 'react-icons/fa';
import database from "../assets/Databasehome.jpg"

const Home = () => {

  const Benifi = [
    {id:1,List:"Experienced professionals with deep industry knowledge",icon:<FaTrophy className='ms-5 me-5'/>},
    {id:2,List:"Comprehensive and flexible service offerings",icon:<FaTrophy className='ms-5 me-5'/>},
    {id:3,List:"Commitment to security and compliance",icon:<FaTrophy className='ms-5 me-5'/>},
    {id:4,List:"Hands-on, practical training approach",icon:<FaTrophy className='ms-5 me-5'/>},
    {id:5,List:"Customer-centric support and consultation",icon:<FaTrophy className='ms-5 me-5'/>},
  ]

  const services = [
    {
      id: 1,
      title: "Hands & Feet Support ",
      description: "On-Site Hardware Installation & Maintenance Installation, replacement, and maintenance of servers, switches, storage devices, and other hardware components",
      icon: <FaScrewdriver className="mx-auto mb-4 text-5xl text-red-600 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-red-800" />
    },
    {
      id: 2,
      title: "Infrastructure Design",
      description: "Tailored data center architecture and design to optimize performance, scalability, and reliability.",
      icon: <FaServer className="mx-auto mb-4 text-5xl text-blue-600 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-blue-800" />
    },
    {
      id: 3,
      title: "Security & Compliance",
      description: "Comprehensive security solutions and compliance management to protect your critical assets.",
      icon: <FaShieldAlt className="mx-auto mb-4 text-5xl text-indigo-600 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-indigo-800" />
    },
    {
      id: 4,
      title: "Managed Services",
      description: "Proactive monitoring, maintenance, and support to ensure your data center runs smoothly 24/7.",
      icon: <FaCogs className="mx-auto mb-4 text-5xl text-orange-600 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-orange-800" />
    },
    {
      id: 5,
      title: "Asset & Inventory Management",
      description: "Comprehensive tracking, tagging, and auditing of data center hardware assets.",
      icon: <FaNetworkWired className="mx-auto mb-4 text-5xl text-green-600 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-green-800" />
    },
    {
      id: 6,
      title: "Emergency & Preventive Maintenance",
      description: "Proactive maintenance schedules and rapid-response services to keep your data center running 24/7.",
      icon: <FaCarBattery  className="mx-auto mb-4 text-5xl text-blue-600 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-blue-800" />
    }
  ];

  const trainings = [
    {
      id: 1,
      title: "Professional Certifications",
      description: "Industry-recognized certifications to advance your career and validate your expertise.",
      icon: <FaCertificate className="mx-auto mb-4 text-5xl text-pink-600 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-pink-800" />
    },
    {
      id: 2,
      title: "Hands-on Workshops",
      description: "Practical training sessions to build real-world skills in data center technologies.",
      icon: <FaHands className="mx-auto mb-4 text-5xl text-green-600 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-green-800" />
    },
    {
      id: 3,
      title: "Custom Training",
      description: "Tailored training solutions designed to meet your organization's specific needs.",
      icon: <FaUser className="mx-auto mb-4 text-5xl text-purple-600 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-purple-800" />
    }
  ];

  return (
    <>
      <main className="container-fluid mx-auto  relative z-10 ">
        <div className='w-full relative bg-gray-800 flex justify-center items-center min-h-screen'>

          <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
            {/* <DotGrid
              dotSize={6}
              gap={15}
              baseColor="#481ce6ff"
              activeColor="#5227ff"
              proximity={70}
              shockRadius={150}
              shockStrength={20}
              resistance={750}
              returnDuration={1.5}
            /> */}
<img src={database} alt="background" className="w-full h-full object-cover object-center" />
          </div>
          <div className='relative z-10 w-full'>

            {/* Hero Section */}
            <section className="text-center max-w-4xl mx-auto h-52 " >
              <div className='text-2xl  md:text-5xl font-extrabold mb-6 text-white'>

                <SplitText text="Build a Techie, Skip a Generation?" />
              </div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-6 text-white">
                <SplitText text="Data Center Services & Training" />
              </h1>
              <p className="p-5 text-xl text-gray-100 font-extrabold">
                Empower your business with cutting-edge data center solutions and expert training programs designed to keep your infrastructure secure, efficient, and future-ready.
              </p>
             
              <div className="flex  justify-between mt-5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4  mx-auto mb-6">
                {[
                  "Hands & Feet Support",
                  "Structured Cabling & Connectivity",
                  "Rack & Stack Services",
                  "Power & Environmental Monitoring",
                  "24/7 Rapid Response Support",
                  "Preventive & Emergency Maintenance",
                  "Performance & Health Checks",
                  "Firmware & Software Updates"
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/30 text-white rounded-lg p-3 text-sm font-semibold text-center cursor-pointer transform transition duration-300 ease-in-out hover:scale-105 hover:bg-white/20"
                  >
                    {item}
                  </div>
                ))}
              </div>
              </div>
            </section>

          </div>
        </div>

      </main>
      <main className="container mx-auto p-6  space-y-16 relative z-10 pt-20">
        {/* Services Section */}
        <section className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 ">Our Data Center Services</h2>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            {services.map(service => (
              <div key={service.id} className="p-8 bg-white border border-gray-200 rounded-xl shadow-lg transition-all duration-500 transform hover:shadow-2xl hover:-translate-y-3 hover:scale-105 hover:rotate-1">
                {service.icon}
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Training Section */}
        <section className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 ">Training Programs</h2>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            {trainings.map(training => (
              <div key={training.id} className="p-8 bg-white border border-gray-200 rounded-xl shadow-lg transition-all duration-500 transform hover:shadow-2xl hover:-translate-y-3 hover:scale-105 hover:rotate-1">
                {training.icon}
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{training.title}</h3>
                <p className="text-gray-600 leading-relaxed">{training.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 ">Why Choose Us?</h2>
          <p className=" mb-4 p-4 hover:text-[#481ce6ff] hover:font-semibold bg-white border border-gray-200 rounded-xl shadow-lg transition-all duration-500 transform hover:shadow-2xl hover:-translate-y-3 hover:scale-105 hover:rotate-1 ">
            We combine industry expertise, innovative technology, and personalized service to deliver unmatched data center solutions and training.
          </p>
          <ul className="list-disc list-none list-inside space-y-2">

           
            {Benifi.map(mydata =>(
              <li className='flex items-center p-1 hover:text-[#481ce6ff] hover:font-semibold bg-white border border-gray-200 rounded-xl shadow-lg transition-all duration-500 transform hover:shadow-2xl hover:-translate-y-3 hover:scale-105 hover:rotate-1 '>{mydata.icon}{mydata.List}</li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
};

export default Home;
