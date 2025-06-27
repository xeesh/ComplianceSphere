import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import type { CaseStudy } from "@shared/schema";

export default function CaseStudies() {
  const { data: caseStudies, isLoading } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies"]
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-light-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl p-8">
                <div className="h-40 bg-gray-200 rounded-lg mb-6"></div>
                <div className="space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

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
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-medium-grey max-w-3xl mx-auto">
            See how leading pharmaceutical and biotech companies achieve 
            regulatory compliance with our solutions.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies?.map((caseStudy, index) => (
            <motion.div
              key={caseStudy.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 h-full">
                <CardContent className="p-0">
                  <div className="mb-6">
                    <img 
                      src={caseStudy.imageUrl || ""} 
                      alt={caseStudy.title}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="text-sm text-primary-blue font-medium">
                      {caseStudy.industry}
                    </div>
                    <h3 className="text-xl font-bold text-dark-grey">{caseStudy.title}</h3>
                    <p className="text-medium-grey">{caseStudy.description}</p>
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-center space-x-4">
                        {typeof caseStudy.metrics === 'object' && caseStudy.metrics && (
                          Object.entries(caseStudy.metrics).slice(0, 2).map(([key, value]) => (
                            <div key={key} className="text-center">
                              <div className="text-lg font-bold text-primary-blue">{value}</div>
                              <div className="text-xs text-medium-grey capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                      <Link href={`/case-studies`}>
                        <Button variant="ghost" className="text-primary-blue hover:text-blue-700 p-0">
                          Read More <ArrowRight className="h-4 w-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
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
