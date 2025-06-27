import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Play, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-light-grey to-white py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <Badge variant="secondary" className="inline-flex items-center px-3 py-1 bg-primary-blue/10 text-primary-blue border-0">
                <Shield className="h-4 w-4 mr-2" />
                FDA 21 CFR Part 11 Compliant
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-dark-grey leading-tight">
                Regulatory-Grade{" "}
                <span className="text-primary-blue">Software Solutions</span>
              </h1>
              <p className="text-xl text-medium-grey leading-relaxed">
                Trusted by regulated industries worldwide. Our FDA 21 CFR Part 11-compliant 
                software systems ensure audit-ready documentation, secure data integrity, 
                and seamless regulatory compliance.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-accent-green hover:bg-green-600 text-white px-8 py-4 text-lg"
              >
                <Play className="h-5 w-5 mr-3" />
                Request Demo
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white px-8 py-4 text-lg"
              >
                <Download className="h-5 w-5 mr-3" />
                Download Brochure
              </Button>
            </div>
            
            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-blue">500+</div>
                <div className="text-sm text-medium-grey">Validated Deployments</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-blue">15+</div>
                <div className="text-sm text-medium-grey">Years in Compliance</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-blue">25</div>
                <div className="text-sm text-medium-grey">Regulated Industries</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern biotech laboratory with monitoring systems" 
              className="rounded-2xl shadow-2xl w-full"
            />
            
            <motion.div 
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent-green/10 rounded-lg flex items-center justify-center">
                  <Shield className="text-accent-green h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold text-dark-grey">100% Audit Ready</div>
                  <div className="text-sm text-medium-grey">Complete digital trail</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
