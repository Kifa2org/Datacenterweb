import React from 'react';
import { FaServer, FaBolt, FaNetworkWired, FaCloud, FaDatabase, FaShieldAlt, FaCogs, FaCertificate ,FaCheck} from 'react-icons/fa';
import { Link } from 'react-router-dom';


const DataCenterCourse = () => {
  const modules = [
    {
      id: 1,
      title: "Introduction to Data Centers",
      icon: <FaServer className="text-4xl text-blue-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-blue-800" />,
      content: [
        "What is a data center?",
        "Types of data centers (Enterprise, Cloud, Colocation, Hyperscale)",
        "Data center tiers (Uptime Institute Tier I–IV)"
      ]
    },
    {
      id: 2,
      title: "Data Center Infrastructure",
      icon: <FaBolt className="text-4xl text-yellow-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-yellow-800" />,
      content: [
        "Power systems (UPS, generators, power distribution)",
        "Cooling systems (CRAC, CRAH, hot aisle/cold aisle, liquid cooling)",
        "Racks, cabling, structured cabling standards"
      ]
    },
    {
      id: 3,
      title: "Networking in Data Centers",
      icon: <FaNetworkWired className="text-4xl text-green-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-green-800" />,
      content: [
        "Switching & routing fundamentals",
        "Data center network topologies (Spine-Leaf, 3-tier architecture)",
        "Firewalls, load balancers, and security appliances"
      ]
    },
    {
      id: 4,
      title: "Virtualization & Cloud",
      icon: <FaCloud className="text-4xl text-purple-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-purple-800" />,
      content: [
        "Server virtualization (VMware, Hyper-V, KVM)",
        "Containers (Docker, Kubernetes)",
        "Hybrid, Private, and Public Cloud integration (AWS, Azure, GCP)"
      ]
    },
    {
      id: 5,
      title: "Storage Systems",
      icon: <FaDatabase className="text-4xl text-red-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-red-800" />,
      content: [
        "SAN, NAS, DAS concepts",
        "RAID levels",
        "Software-defined storage"
      ]
    },
    {
      id: 6,
      title: "Data Center Operations",
      icon: <FaCogs className="text-4xl text-orange-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-orange-800" />,
      content: [
        "Monitoring & management (DCIM, SNMP, telemetry)",
        "Disaster recovery & backup strategies",
        "ITIL & best practices for operations"
      ]
    },
    {
      id: 7,
      title: "Cybersecurity in Data Centers",
      icon: <FaShieldAlt className="text-4xl text-indigo-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-indigo-800" />,
      content: [
        "Zero Trust architecture",
        "Physical security (access control, biometrics)",
        "Network security (IDS/IPS, firewalls)"
      ]
    },
    {
      id: 8,
      title: "Emerging Technologies",
      icon: <FaServer className="text-4xl text-teal-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-teal-800" />,
      content: [
        "Edge computing",
        "AI/ML workloads in data centers",
        "Green data centers (energy efficiency, sustainability)"
      ]
    },
    {
      id: 9,
      title: "Certification Prep (Optional)",
      icon: <FaCertificate className="text-4xl text-pink-600 mb-2 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:text-pink-800" />,
      content: [
        "Uptime Institute certifications",
        "Cisco CCNP Data Center",
        "CompTIA Data+ / Cloud+",
        "AWS Data Center Operations certifications"
      ]
    }
  ];

  return (
    <div className="container mx-auto p-6 pt-20">
      <h1 className="text-4xl font-bold mb-6 text-center">Data Center Course</h1>
      <p className="text-lg mb-8 text-center">
        Welcome to the Data Center course page. Here you will find all the information and resources related to our Data Center course.
      </p>
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-center">Course Overview</h2>
        <p className="text-center">
          This course covers the fundamentals of data center technologies, including infrastructure, networking, storage, and security. It is designed for IT professionals looking to enhance their knowledge and skills in managing modern data centers.
        </p>
      </section>
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-6 text-center">Course Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <div
              key={module.id}
              className="bg-white rounded-lg shadow-lg p-6 transition-all duration-500 transform hover:shadow-2xl hover:-translate-y-3 hover:scale-105 hover:rotate-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-center mb-4">
                {module.icon}
                <h3 className="text-xl font-semibold mb-2">Module {module.id}: {module.title}</h3>
              </div>
              <ul className="list-disc list-inside space-y-1">
                {module.content.map((item, idx) => (
                  <>
                  <div className='flex items-center'>

                  <FaCheck  style={{fontSize:"9px"}}/>
                  <li key={idx} className=" ms-2 text-sm list-none">{item}</li>
                  </div>
                </>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="text-center">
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
    </div>
  );
};

export default DataCenterCourse;
