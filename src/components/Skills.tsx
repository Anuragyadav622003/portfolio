// src/components/Skills.tsx
'use client'

import { motion } from 'framer-motion'

const skillCategories = [
  {
    name: 'Machine Learning',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'Scikit-learn', level: 90 },
      { name: 'TensorFlow', level: 85 },
      { name: 'Pandas/Numpy', level: 95 },
      { name: 'ML Algorithms', level: 90 }
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    name: 'Backend Development',
    skills: [
      { name: 'Node.js', level: 92 },
      { name: 'NestJS', level: 88 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'Redis', level: 80 },
      { name: 'Docker', level: 85 }
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    name: 'Frontend Development',
    skills: [
      { name: 'React/Next.js', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Three.js', level: 75 },
      { name: 'Framer Motion', level: 80 }
    ],
    color: 'from-green-500 to-emerald-500'
  }
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold gradient-text mb-4">
            3D Competency Sphere
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Interactive visualization of technical expertise across machine learning, 
            backend systems, and frontend development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-card rounded-2xl p-6 border border-gray-800 hover:border-primary/30 transition-all duration-300"
            >
              <div className="text-center mb-6">
                <h3 className={`text-2xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.name}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-medium group-hover:text-primary transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-primary font-bold text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20"
        >
          <h3 className="text-3xl font-bold text-center text-white mb-8">
            LeetCode Analytics
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              number="350" 
              label="Easy Problems" 
              color="from-green-500 to-emerald-500"
            />
            <StatCard 
              number="100" 
              label="Medium Problems" 
              color="from-yellow-500 to-orange-500"
            />
            <StatCard 
              number="50" 
              label="Hard Problems" 
              color="from-red-500 to-pink-500"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function StatCard({ number, label, color }: { number: string; label: string; color: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-card rounded-xl p-6 text-center border border-gray-800"
    >
      <div className={`text-4xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent mb-2`}>
        {number}
      </div>
      <div className="text-gray-300 text-sm">
        {label}
      </div>
    </motion.div>
  )
}