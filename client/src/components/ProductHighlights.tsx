import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, ExternalLink, Thermometer, Droplets, Wind, TrendingUp, Microscope, Calculator, FileText, Database } from "lucide-react";
import { Link } from "wouter";
import type { Product } from "@shared/schema";

const productIcons = {
  "Environmental Monitoring System": [Thermometer, Droplets, Wind, TrendingUp],
  "Microbial Assay Zone Reader": [Microscope, Calculator, FileText, Database]
};

export default function ProductHighlights() {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"]
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            {[1, 2].map((i) => (
              <div key={i} className="bg-light-grey rounded-2xl p-8">
                <div className="h-48 bg-gray-200 rounded-xl mb-6"></div>
                <div className="space-y-4">
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-dark-grey mb-4">
            Proven Software Solutions
          </h2>
          <p className="text-xl text-medium-grey max-w-3xl mx-auto">
            Industry-leading software systems designed for regulated environments 
            with built-in compliance features.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {products?.map((product, index) => {
            const icons = productIcons[product.name as keyof typeof productIcons] || [];
            
            return (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="bg-light-grey rounded-2xl p-8 hover:shadow-lg transition-all duration-300 h-full">
                  <CardContent className="p-0">
                    <div className="mb-6">
                      <img 
                        src={product.imageUrl || ""} 
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-xl"
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-bold text-dark-grey">{product.name}</h3>
                        <Badge className="bg-accent-green/10 text-accent-green border-0">
                          {product.complianceLevel}
                        </Badge>
                      </div>
                      
                      <p className="text-medium-grey leading-relaxed">
                        {product.description}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4">
                        {Array.isArray(product.features) ? product.features.slice(0, 4).map((feature, featureIndex) => {
                          const IconComponent = icons[featureIndex];
                          return (
                            <div key={featureIndex} className="flex items-center space-x-2">
                              {IconComponent && <IconComponent className="h-4 w-4 text-primary-blue" />}
                              <span className="text-sm text-dark-grey">{feature}</span>
                            </div>
                          );
                        }) : null}
                      </div>
                      
                      <div className="flex space-x-4 pt-4">
                        <Link href={`/products/${product.slug}`}>
                          <Button className="flex-1 bg-primary-blue hover:bg-blue-700 text-white">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Learn More
                          </Button>
                        </Link>
                        <Button 
                          variant="outline" 
                          className="border border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Datasheet
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
