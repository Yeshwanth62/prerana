import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Star, BookOpen, Zap, Atom, Waves } from 'lucide-react';

const Courses = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const courses = [
    {
      title: 'Quantum Mechanics Fundamentals',
      level: 'Advanced',
      duration: '12 weeks',
      students: 1250,
      rating: 4.9,
      price: '$299',
      image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: Atom,
      description: 'Dive deep into the quantum world and understand the fundamental principles that govern atomic and subatomic particles.',
      topics: ['Wave-Particle Duality', 'Schrödinger Equation', 'Quantum Entanglement', 'Heisenberg Principle'],
      instructor: 'Dr. Sarah Johnson'
    },
    {
      title: 'Classical Mechanics',
      level: 'Beginner',
      duration: '8 weeks',
      students: 2100,
      rating: 4.8,
      price: '$199',
      image: 'https://images.pexels.com/photos/371589/pexels-photo-371589.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: Zap,
      description: 'Master the fundamental principles of motion, forces, and energy in classical physics systems.',
      topics: ['Newton\'s Laws', 'Energy Conservation', 'Rotational Motion', 'Oscillations'],
      instructor: 'Prof. David Kumar'
    },
    {
      title: 'Electromagnetic Theory',
      level: 'Intermediate',
      duration: '10 weeks',
      students: 1800,
      rating: 4.7,
      price: '$249',
      image: 'https://images.pexels.com/photos/159740/library-la-trobe-study-students-159740.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: Waves,
      description: 'Explore the fascinating world of electric and magnetic fields and their interactions.',
      topics: ['Maxwell\'s Equations', 'Electromagnetic Waves', 'Field Theory', 'Applications'],
      instructor: 'Prof. Michael Chen'
    },
    {
      title: 'Astrophysics & Cosmology',
      level: 'Advanced',
      duration: '14 weeks',
      students: 950,
      rating: 4.9,
      price: '$349',
      image: 'https://images.pexels.com/photos/816608/pexels-photo-816608.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: BookOpen,
      description: 'Journey through the cosmos and understand stellar evolution, galaxies, and the universe itself.',
      topics: ['Stellar Physics', 'Black Holes', 'Dark Matter', 'Big Bang Theory'],
      instructor: 'Dr. Emily Rodriguez'
    },
    {
      title: 'Thermodynamics',
      level: 'Intermediate',
      duration: '9 weeks',
      students: 1600,
      rating: 4.6,
      price: '$229',
      image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: Zap,
      description: 'Understand heat, temperature, and energy transfer in various physical systems.',
      topics: ['Laws of Thermodynamics', 'Entropy', 'Heat Engines', 'Statistical Mechanics'],
      instructor: 'Prof. David Kumar'
    },
    {
      title: 'Nuclear Physics',
      level: 'Advanced',
      duration: '11 weeks',
      students: 720,
      rating: 4.8,
      price: '$319',
      image: 'https://images.pexels.com/photos/159740/library-la-trobe-study-students-159740.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: Atom,
      description: 'Explore the atomic nucleus, radioactivity, and nuclear reactions.',
      topics: ['Nuclear Structure', 'Radioactive Decay', 'Nuclear Reactions', 'Applications'],
      instructor: 'Prof. Michael Chen'
    }
  ];

  return (
    <section id="courses" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Physics Courses
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose from our comprehensive range of physics courses designed to take you from 
            fundamental concepts to advanced theoretical frameworks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative h-96 [perspective:1000px] cursor-pointer"
              onMouseEnter={() => setFlippedCard(index)}
              onMouseLeave={() => setFlippedCard(null)}
            >
              <div
                className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                  flippedCard === index ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                {/* Front of card */}
                <div className="absolute inset-0 h-full w-full [backface-visibility:hidden] rounded-xl overflow-hidden bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <course.icon className="w-8 h-8 text-cyan-400" />
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        course.level === 'Beginner' ? 'bg-green-500/80 text-white' :
                        course.level === 'Intermediate' ? 'bg-yellow-500/80 text-white' :
                        'bg-red-500/80 text-white'
                      }`}>
                        {course.level}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-white">{course.title}</h3>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4 text-sm text-gray-300">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {course.duration}
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          {course.students}
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="ml-1 text-white font-semibold">{course.rating}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-cyan-400">{course.price}</span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold"
                      >
                        Enroll Now
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Back of card */}
                <div className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-xl overflow-hidden bg-gradient-to-br from-cyan-500/20 to-purple-600/20 backdrop-blur-md border border-white/20">
                  <div className="p-6 h-full flex flex-col">
                    <h3 className="text-xl font-bold mb-3 text-white">{course.title}</h3>
                    <p className="text-gray-300 mb-4 flex-grow">{course.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="text-cyan-400 font-semibold mb-2">Topics Covered:</h4>
                      <ul className="text-sm text-gray-300 space-y-1">
                        {course.topics.map((topic, i) => (
                          <li key={i} className="flex items-center">
                            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></div>
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="border-t border-white/20 pt-4">
                      <p className="text-sm text-gray-300">Instructor: <span className="text-cyan-400">{course.instructor}</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;