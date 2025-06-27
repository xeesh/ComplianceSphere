import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Cog, BarChart3, CheckCircle } from "lucide-react";

const solutions = [
  {
    icon: Shield,
    title: "Data Integrity",
    description: "ALCOA+ principles built into every module with tamper-evident audit trails and secure e-signatures.",
    features: [
      "Electronic signatures (21 CFR Part 11)",
      "Complete audit trails",
      "Access controls & user management"
    ]
  },
  {
    icon: Cog,
    title: "Workflow Automation",
    description: "Reduce manual errors and ensure consistent processes with automated workflows and notifications.",
    features: [
      "Automated data collection",
      "Real-time alerts & notifications",
      "Workflow validation tools"
    ]
  },
  {
    icon: BarChart3,
    title: "Regulatory Reporting",
    description: "Generate inspection-ready reports with built-in templates for FDA, EMA, and other regulatory bodies.",
    features: [
      "Pre-validated report templates",
      "Automated report generation",
      "Multi-format export (PDF, CSV, XML)"
    ]
  }
];

export default function Solutions() {
  return (
    <section className="py-20 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-dark-grey mb-4">
            Complete Regulatory Solutions
          </h2>
          <p className="text-xl text-medium-grey max-w-3xl mx-auto">
            Streamline compliance workflows across your entire organization 
            with integrated software solutions.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow h-full">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary-blue/10 rounded-lg flex items-center justify-center mb-6">
                    <solution.icon className="text-primary-blue h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-dark-grey mb-4">{solution.title}</h3>
                  <p className="text-medium-grey mb-6">{solution.description}</p>
                  <div className="space-y-2">
                    {solution.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-dark-grey">
                        <CheckCircle className="h-4 w-4 text-accent-green mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
