import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, BookOpen } from 'lucide-react';

const Faculties = () => {
  const faculties = [
    {
      name: 'NANDISHA BEVKAL',
      title: 'Physics Professor',
      image: 'https://i.postimg.cc/JnTZ0qTp/Whats-App-Image-1947-06-24-at-15-07-14.jpg',
      rating: 4.9,
      students: 2500,
      courses: 15,
      specialization: 'Quantum Mechanics, Theoretical Physics.modern physices'
    },
    {
      name: 'Pallavi M B',
      title: 'Physics Expert',
      image: 'https://i.postimg.cc/8CzRhc7K/Whats-App-Image-1947-06-24-at-15-07-15.jpg',
      rating: 4.8,
      students: 1800,
      courses: 12,
      specialization: 'Fundamental Physics'
    },
    {
      name: 'MADHU',
      title: 'Physics Professor',
      image: 'https://i.postimg.cc/BQZnZKkV/Whats-App-Image-1947-06-24-at-15-07-15-1.jpg',
      rating: 4.9,
      students: 3200,
      courses: 18,
      specialization: 'Basic Physics'
    },
    {
      name: 'Karthik N',
      title: 'Physics Professor',
      image: 'https://i.postimg.cc/MTjdQH4k/Whats-App-Image-1947-06-24-at-15-07-16.jpg',
      rating: 4.7,
      students: 2100,
      courses: 14,
      specialization: 'Solid State Physics , Electricity and Magnetism'
    }
  ];

  return (
    <section id="faculties" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Meet Our Expert Faculty
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Learn from world-renowned physicists and researchers who bring decades of experience 
            and cutting-edge knowledge to your learning journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {faculties.map((faculty, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative p-6">
                <div className="relative mb-4">
                  <img
                    src={faculty.image}
                    alt={faculty.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-cyan-400/50"
                  />
                  <div className="absolute -top-2 -right-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full p-2">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-center mb-2">{faculty.name}</h3>
                <p className="text-cyan-400 text-center mb-4">{faculty.title}</p>
                <p className="text-sm text-gray-300 text-center mb-4">{faculty.specialization}</p>

                <div className="flex justify-center items-center mb-4">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-white font-semibold">{faculty.rating}</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex items-center justify-between">
                    <span>Students:</span>
                    <span className="text-cyan-400 font-semibold">{faculty.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Courses:</span>
                    <div className="flex items-center">
                      <BookOpen className="w-4 h-4 mr-1" />
                      <span className="text-cyan-400 font-semibold">{faculty.courses}</span>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-2 rounded-lg font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  View Profile
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faculties;