// src/components/Experience.tsx
'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Award } from 'lucide-react'

const experiences = [
  {
    company: "Tech Startup Inc.",
    role: "Full Stack Developer",
    period: "2023 - Present",
    location: "Remote",
    description: "Led development of scalable web applications serving 10,000+ users",
    achievements: [
      "Improved application performance by 40% through code optimization",
      "Implemented CI/CD pipeline reducing deployment time by 60%",
      "Mentored 3 junior developers in best practices"
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
    type: "work"
  },
  {
    company: "AI Research Lab",
    role: "Machine Learning Intern",
    period: "2022 - 2023", 
    location: "San Francisco, CA",
    description: "Developed and deployed ML models for predictive analytics",
    achievements: [
      "Built ensemble model achieving 94% accuracy on classification tasks",
      "Reduced model inference time by 70% through optimization",
      "Published research paper on novel ML approach"
    ],
    technologies: ["Python", "TensorFlow", "Scikit-learn", "PyTorch"],
    type: "work"
  },
  {
    company: "LeetCode",
    role: "500+ Problems Solved",
    period: "2021 - Present",
    location: "Global",
    description: "Consistent practice in data structures and algorithms",
    achievements: [
      "350 Easy problems with optimal solutions",
      "100 Medium problems focusing on efficiency", 
      "50 Hard problems demonstrating advanced problem-solving"
    ],
    technologies: ["Algorithms", "Data Structures", "System Design"],
    type: "achievement"
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold gradient-text mb-4">
            Career Journey
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            From machine learning research to production systems, 
            building expertise across the full stack.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} items-start gap-8 mb-12`}
            >
              <div className="flex flex-col items-center">
                <div className={`w-4 h-4 rounded-full ${
                  exp.type === 'achievement' ? 'bg-warning' : 'bg-primary'
                }`} />
                <div className="w-0.5 h-full bg-gray-700 mt-2" />
              </div>

              <div className={`flex-1 bg-card rounded-2xl p-6 border border-gray-800 hover:border-primary/30 transition-all duration-300 ${
                index % 2 === 0 ? 'ml-4' : 'mr-4'
              }`}>
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-4 text-gray-300 mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                    </div>
                    <p className="text-primary font-semibold">{exp.company}</p>
                  </div>
                  
                  {exp.type === 'achievement' && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-warning/20 text-warning rounded-full text-sm mt-2 md:mt-0">
                      <Award className="w-4 h-4" />
                      Achievement
                    </div>
                  )}
                </div>

                <p className="text-gray-300 mb-4">{exp.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-white mb-2">Key Achievements:</h4>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                        <span className="text-primary mt-1">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}