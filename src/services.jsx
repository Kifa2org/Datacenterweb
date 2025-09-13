import React from 'react';
import { FaServer, FaCogs, FaCloud, FaNetworkWired, FaDatabase, FaShieldAlt, FaBolt } from 'react-icons/fa';
import { Link } from 'react-router-dom';


const Services = () => {
  const services = [
    {
      id: 1,
      title: "Colocation Services",
      icon: <FaServer className="text-4xl text-blue-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-blue-800" />,
      content: [
        "Rack and stack space (rack units, cages, or entire rooms) for your own servers.",
        "Includes power, cooling, and physical security."
      ]
    },
    {
      id: 2,
      title: "Managed Hosting",
      icon: <FaCogs className="text-4xl text-yellow-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-yellow-800" />,
      content: [
        "Data center provides the servers + manages hardware, OS, and sometimes applications.",
        "Reduces IT overhead for the customer."
      ]
    },
    {
      id: 3,
      title: "Cloud Services",
      icon: <FaCloud className="text-4xl text-purple-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-purple-800" />,
      content: [
        "Private Cloud – dedicated infrastructure for one client.",
        "Public Cloud – shared infrastructure (AWS, Azure, GCP).",
        "Hybrid Cloud – combination of both."
      ]
    },
    {
      id: 4,
      title: "Networking Services",
      icon: <FaNetworkWired className="text-4xl text-green-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-green-800" />,
      content: [
        "High-speed internet backbone connectivity.",
        "Load balancing, firewalls, VPN, SD-WAN.",
        "Redundant connections (carrier-neutral data centers)."
      ]
    },
    {
      id: 5,
      title: "Storage & Backup",
      icon: <FaDatabase className="text-4xl text-red-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-red-800" />,
      content: [
        "SAN, NAS, Object Storage.",
        "Data backup and disaster recovery (DRaaS – Disaster Recovery as a Service)."
      ]
    },
    {
      id: 6,
      title: "Disaster Recovery & Business Continuity",
      icon: <FaShieldAlt className="text-4xl text-indigo-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-indigo-800" />,
      content: [
        "Geographically separate backup data centers.",
        "Failover mechanisms.",
        "High availability (HA) solutions."
      ]
    },
    {
      id: 7,
      title: "Security Services",
      icon: <FaShieldAlt className="text-4xl text-teal-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-teal-800" />,
      content: [
        "Physical security (biometrics, surveillance).",
        "Network security (IDS/IPS, DDoS protection, firewalls).",
        "Compliance support (ISO, HIPAA, PCI-DSS, GDPR)."
      ]
    },
    {
      id: 8,
      title: "Monitoring & Management",
      icon: <FaCogs className="text-4xl text-orange-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-orange-800" />,
      content: [
        "24/7 Network Operations Center (NOC).",
        "Remote Hands (technicians available onsite).",
        "Data Center Infrastructure Management (DCIM)."
      ]
    },
    {
      id: 9,
      title: "Edge Data Center Services",
      icon: <FaBolt className="text-4xl text-pink-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-pink-800" />,
      content: [
        "Placing smaller data centers closer to end-users.",
        "Used for IoT, gaming, streaming, and low-latency apps."
      ]
    },
    {
      id: 10,
      title: "Green / Sustainable Data Center Services",
      icon: <FaBolt className="text-4xl text-cyan-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-cyan-800" />,
      content: [
        "Energy-efficient cooling (free cooling, liquid cooling).",
        "Renewable energy (solar, wind-powered).",
        "Carbon footprint reporting."
      ]
    }
  ];

  return (
    <>
    
    
    <div className="services-page p-6 max-w-6xl mx-auto pt-20">
      <h1 className="text-4xl font-bold mb-6 text-center">Data Center Services</h1>
      <p className="text-lg mb-8 text-center">
        Explore our comprehensive range of data center services designed to meet your infrastructure needs.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div
            key={service.id}
            className="bg-white rounded-lg shadow-lg p-6 transition-all duration-500 transform hover:shadow-2xl hover:-translate-y-3 hover:scale-105 hover:rotate-1 animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-center mb-4">
              {service.icon}
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            </div>
            <ul className="list-disc list-inside space-y-1">
              {service.content.map((item, idx) => (
                <li key={idx} className="text-sm">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

          <section className="text-center mb-5">
        <h2 className="text-3xl font-semibold mb-4">Enrollment</h2>
        <p className="mb-4">
          To enroll in this course, please contact our support team or visit the enrollment page on our website.
        </p>
        <Link to="/contact">
        <button className="bg-red-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-red-700 transition-colors duration-300">
          Enroll Now
        </button>
        </Link>
      </section>
            </>
  );
};

export default Services;
