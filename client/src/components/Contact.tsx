import { useState } from "react";
import { motion } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Phone, Mail, MessageSquare, Calendar, Download, DollarSign, Send } from "lucide-react";

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  company: z.string().optional(),
  department: z.string().min(1, "Department is required"),
  message: z.string().min(1, "Message is required"),
  privacyConsent: z.boolean().refine(val => val === true, "Privacy consent is required")
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    icon: Phone,
    title: "Phone Support",
    value: "+1 (555) 123-4567",
    subtitle: "Monday - Friday, 8AM - 6PM EST"
  },
  {
    icon: Mail,
    title: "Email Support",
    value: "support@4dsolutions.com",
    subtitle: "Response within 2 hours"
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    value: "+1 (555) 987-6543",
    subtitle: "Instant messaging support"
  }
];

const quickActions = [
  { icon: Calendar, title: "Schedule a Demo", variant: "default" as const },
  { icon: Download, title: "Download Product Brochure", variant: "outline" as const },
  { icon: DollarSign, title: "Request Quote", variant: "outline" as const }
];

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      department: "",
      message: "",
      privacyConsent: false
    }
  });

  const contactMutation = useMutation({
    mutationFn: (data: Omit<ContactFormData, 'privacyConsent'>) => 
      apiRequest("POST", "/api/contact", data),
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 2 hours.",
      });
      form.reset();
      setIsSubmitting(false);
    },
    onError: (error: any) => {
      toast({
        title: "Failed to send message",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    const { privacyConsent, ...submitData } = data;
    contactMutation.mutate(submitData);
  };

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
            Ready to Get Started?
          </h2>
          <p className="text-xl text-medium-grey max-w-3xl mx-auto">
            Contact our regulatory compliance experts to discuss your software validation needs.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div 
                  key={index}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icon className="text-primary-blue h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-grey mb-1">{info.title}</h3>
                    <p className="text-medium-grey">{info.value}</p>
                    <p className="text-sm text-medium-grey">{info.subtitle}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <Card className="bg-white rounded-xl p-6 border border-gray-200">
              <CardContent className="p-0">
                <h3 className="font-semibold text-dark-grey mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  {quickActions.map((action, index) => (
                    <Button 
                      key={index}
                      variant={action.variant}
                      className={`w-full justify-between ${
                        action.variant === 'default' 
                          ? 'bg-accent-green hover:bg-green-600 text-white' 
                          : action.variant === 'outline' && index === 1
                          ? 'border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white'
                          : 'border-gray-300 text-dark-grey hover:bg-gray-50'
                      }`}
                    >
                      <span>{action.title}</span>
                      <action.icon className="h-4 w-4" />
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white rounded-2xl p-8 shadow-sm">
              <CardContent className="p-0">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-dark-grey">
                              First Name *
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="John" 
                                className="border-gray-200 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-dark-grey">
                              Last Name *
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Doe" 
                                className="border-gray-200 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-dark-grey">
                            Email Address *
                          </FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="john.doe@company.com" 
                              className="border-gray-200 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-dark-grey">
                            Company
                          </FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your Company Name" 
                              className="border-gray-200 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="department"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-dark-grey">
                            Department *
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="border-gray-200 focus:ring-2 focus:ring-primary-blue focus:border-transparent">
                                <SelectValue placeholder="Select Department" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="quality">Quality Assurance</SelectItem>
                              <SelectItem value="regulatory">Regulatory Affairs</SelectItem>
                              <SelectItem value="it">IT/Systems</SelectItem>
                              <SelectItem value="operations">Operations</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-dark-grey">
                            Message *
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              rows={4}
                              placeholder="Tell us about your compliance software needs..." 
                              className="border-gray-200 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="privacyConsent"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              className="mt-1"
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-sm text-medium-grey">
                              I agree to the{" "}
                              <a href="#" className="text-primary-blue hover:underline">
                                Privacy Policy
                              </a>{" "}
                              and consent to being contacted about 4D Solutions products and services.
                            </FormLabel>
                            <FormMessage />
                          </div>
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-accent-green hover:bg-green-600 text-white px-8 py-4 text-lg"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                      <Send className="h-5 w-5 ml-2" />
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
