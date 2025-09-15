import React from 'react';
import { motion } from 'framer-motion';
import { Target, Award, Users, Globe } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '10,000+', label: 'Active Students' },
    { icon: Award, value: '500+', label: 'Courses Available' },
    { icon: Globe, value: '50+', label: 'Countries Reached' },
    { icon: Target, value: '98%', label: 'Success Rate' }
  ];

  const values = [
    {
      title: 'Excellence in Education',
      description: 'We maintain the highest standards in physics education with cutting-edge curriculum and world-class faculty.',
      icon: Award
    },
    {
      title: 'Innovation & Research',
      description: 'Our commitment to pushing the boundaries of physics education through innovative teaching methods.',
      icon: Target
    },
    {
      title: 'Global Community',
      description: 'Building a worldwide network of physics enthusiasts and future scientists.',
      icon: Globe
    },
    {
      title: 'Student Success',
      description: 'Dedicated to helping every student achieve their full potential in physics and beyond.',
      icon: Users
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            About AJA Physics Academy
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Founded with a vision to make physics accessible and exciting for everyone, AJA Physics Academy 
            has been at the forefront of innovative physics education for over a decade. We believe that 
            understanding the fundamental laws of nature is key to shaping the future of humanity.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20"
            >
              <stat.icon className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-3xl font-bold text-white mb-2"
              >
                {stat.value}
              </motion.div>
              <p className="text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 backdrop-blur-md rounded-xl p-8 border border-cyan-400/30"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              To democratize physics education by providing world-class, accessible learning experiences 
              that inspire curiosity, foster critical thinking, and prepare students for careers in 
              science, technology, and research. We strive to make complex physics concepts 
              understandable and engaging for learners at all levels.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 backdrop-blur-md rounded-xl p-8 border border-purple-400/30"
          >
            <h3 className="text-2xl font-bold text-purple-400 mb-4">Our Vision</h3>
            <p className="text-gray-300 leading-relaxed">
              To be the leading global platform for physics education, recognized for innovation, 
              excellence, and impact. We envision a world where every curious mind has access to 
              high-quality physics education, contributing to scientific advancement and 
              technological progress for the betterment of humanity.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Our Core Values
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 hover:border-cyan-400/50 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-cyan-500 to-purple-600 p-3 rounded-lg">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{value.title}</h4>
                    <p className="text-gray-300">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center bg-gradient-to-r from-cyan-500/20 to-purple-600/20 backdrop-blur-md rounded-xl p-12 border border-white/20"
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Start Your Physics Journey?</h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of students worldwide in exploring the fascinating world of physics. 
            Your scientific adventure begins here.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg"
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;