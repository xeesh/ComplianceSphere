import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Award, Users, Globe } from "lucide-react";

const aboutFeatures = [
  {
    icon: Award,
    title: "ISO 27001 Certified",
    description: "Information security management systems"
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Former FDA validators and compliance specialists"
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Supporting regulated industries worldwide"
  }
];

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-dark-grey">
                15+ Years of Regulatory Excellence
              </h2>
              <p className="text-xl text-medium-grey leading-relaxed">
                Founded by regulatory compliance experts, 4D Solutions has been at the 
                forefront of FDA 21 CFR Part 11 software development since 2008.
              </p>
            </div>
            
            <div className="space-y-6">
              {aboutFeatures.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="text-primary-blue h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-grey">{feature.title}</h3>
                    <p className="text-medium-grey">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="flex space-x-4">
              <Button className="bg-primary-blue hover:bg-blue-700 text-white">
                Our Team
              </Button>
              <Button 
                variant="outline" 
                className="border border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white"
              >
                Certifications
              </Button>
            </div>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Professional team meeting discussing compliance strategies" 
              className="rounded-2xl shadow-2xl w-full"
            />
            
            <motion.div 
              className="absolute -top-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-blue mb-2">500+</div>
                <div className="text-sm text-medium-grey">Successful Validations</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
