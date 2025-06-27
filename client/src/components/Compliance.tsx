import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, History, Lock, Database, Tag } from "lucide-react";

const complianceFeatures = [
  {
    icon: FileText,
    title: "Electronic Signatures",
    description: "Legally binding e-signatures with user authentication and non-repudiation controls."
  },
  {
    icon: History,
    title: "Complete Audit Trails",
    description: "Comprehensive logging of all system activities with tamper-evident records."
  },
  {
    icon: Lock,
    title: "Access Controls",
    description: "Role-based permissions and secure user management with password policies."
  },
  {
    icon: Database,
    title: "Data Integrity",
    description: "ALCOA+ compliant data handling with validation and verification processes."
  }
];

export default function Compliance() {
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
              <Badge className="inline-flex items-center px-3 py-1 bg-accent-green/10 text-accent-green border-0">
                <Tag className="h-4 w-4 mr-2" />
                FDA Validated
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-dark-grey">
                Built for Regulatory Excellence
              </h2>
              <p className="text-xl text-medium-grey leading-relaxed">
                Every feature designed with 21 CFR Part 11 compliance at its core. 
                From secure user authentication to complete audit trails, our software 
                meets the highest regulatory standards.
              </p>
            </div>
            
            <div className="space-y-6">
              {complianceFeatures.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-8 h-8 bg-accent-green/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <feature.icon className="text-accent-green h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-grey mb-2">{feature.title}</h3>
                    <p className="text-medium-grey">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <Button 
              size="lg"
              className="bg-primary-blue hover:bg-blue-700 text-white px-8 py-4 text-lg"
            >
              <FileText className="h-5 w-5 mr-3" />
              Download Compliance Guide
            </Button>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Regulatory compliance documentation workflow" 
              className="rounded-2xl shadow-2xl w-full"
            />
            
            <motion.div 
              className="absolute top-6 right-6 bg-white p-4 rounded-xl shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-accent-green rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-dark-grey">Audit Trail Active</span>
              </div>
            </motion.div>
            
            <motion.div 
              className="absolute -bottom-4 -left-4 bg-secondary-blue text-white p-6 rounded-xl shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">100%</div>
                <div className="text-sm opacity-90">Compliance Rate</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
