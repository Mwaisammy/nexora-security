import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Key,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import heroImage from "@/assets/hero-security.jpg";
import benefitsImage from "@/assets/benefits-image.jpg";
import fingerprintReader from "@/assets/bimetric.webp";
import magneticLock from "@/assets/magnetic-lock.jpg";
import zlBracket from "@/assets/z-l-bracket.webp";
import psu from "@/assets/psu.jpg";
import battery from "@/assets/battery.jpg";
import cable from "@/assets/cable.jpg";
import breakGlass from "@/assets/break-glass.jpg";
import doorOverride from "@/assets/door-exit.jpeg";
import rfidCards from "@/assets/rfid-cards.jpg";
import whatsapp from "../assets/whatsapp-nobg.png";
import { Link } from "react-router-dom";

const Index = () => {
  const benefits = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Enhanced Security",
      description:
        "Unique RFID and fingerprint access ensures only authorized individuals can enter your property.",
    },
    {
      icon: <Key className="h-8 w-8" />,
      title: "Keyless Convenience",
      description:
        "No more lost keys or lockouts. Tenants enjoy seamless access with cards or biometrics.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Easy Management",
      description:
        "Instantly deactivate lost cards and manage tenant access from a central system.",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Increased Property Value",
      description:
        "Modern security systems make your property more attractive to potential tenants.",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Long-term Savings",
      description:
        "Reduce costs on lock replacements and manual security management over time.",
    },
  ];

  const products = [
    { item: "Fingerprint Reader", price: "20,000", image: fingerprintReader },
    { item: "Magnetic Lock", price: "4,500", image: magneticLock },
    { item: "ZL Bracket", price: "2,500", image: zlBracket },
    { item: "PSU (Power Supply Unit)", price: "3,000", image: psu },
    { item: "Battery", price: "2,500", image: battery },
    { item: "Cable", price: "2,500", image: cable },
    { item: "Break Glass", price: "1,500", image: breakGlass },
    { item: "Door Override", price: "2,000", image: doorOverride },
    { item: "RFID Cards (each)", price: "300", image: rfidCards },
  ];

  const whatsappNumber = "254115450287"; // Replace with actual WhatsApp number
  const whatsappMessage =
    "Hi Nexora, I'm interested in getting a free consultation for access control systems for my property. Please get in touch!";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-hero sticky top-0 z-50 text-primary-foreground py-4 shadow-medium">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <a href={"/"}>
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8" />
              <span className="text-2xl font-bold">NEXORA SECURITY</span>
            </div>
          </a>
          <nav className="hidden md:flex space-x-6">
            <a
              href="#benefits"
              className="hover:text-gray-900 transition-colors"
            >
              Benefits
            </a>
            <a
              href="#pricing"
              className="hover:text-gray-900 transition-colors"
            >
              Pricing
            </a>
            <a
              href="#contact"
              className="hover:text-gray-900 transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge
                variant="secondary"
                className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30"
              >
                Advanced Property Security Solutions
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Safe, Convenient & Reliable Access Control
              </h1>
              <p className="text-xl text-primary-foreground/90 leading-relaxed">
                Transform your apartments and rental properties with
                cutting-edge RFID and fingerprint access control systems.
                Enhance security while providing unmatched convenience for your
                tenants.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-emerald-500  text-white hover:bg-emerald-600 shadow-medium"
                  onClick={() =>
                    window.open(
                      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        whatsappMessage
                      )}`,
                      "_blank"
                    )
                  }
                >
                  <img src={whatsapp} className="h-6 w-6" alt="whats-app" />
                  Get Free Consultation
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-black/30  hover:bg-black/50 hover:text-white"
                >
                  <a href={"#pricing"}>View Pricing</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src={heroImage}
                alt="Modern security access control system"
                className="rounded-lg shadow-large w-full h-auto"
              />
              <div className="absolute -bottom-4 -right-4 bg-success-green text-white p-4 rounded-lg shadow-medium">
                <CheckCircle className="h-6 w-6 mb-2" />
                <p className="font-semibold">Trusted by 500+</p>
                <p className="text-sm">Property Owners</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-accent/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              Why Choose Nexora
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Benefits for Property Owners & Tenants
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our advanced access control systems provide unmatched security and
              convenience for modern properties.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="bg-gradient-card shadow-soft border-0 hover:shadow-medium transition-all duration-300"
              >
                <CardHeader>
                  <div className="text-trust-blue mb-4">{benefit.icon}</div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={benefitsImage}
                alt="Happy tenants using secure access control"
                className="rounded-lg shadow-medium w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold">
                Transform Your Property Security Today
              </h3>
              <p className="text-lg text-muted-foreground">
                Join hundreds of property owners who have upgraded their
                security with Nexora's professional installation and ongoing
                support.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-success-green" />
                  <span>Professional installation and setup</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-success-green" />
                  <span>Ongoing technical support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-success-green" />
                  <span>High-quality components with warranty</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              Transparent Pricing
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Complete System Components & Pricing
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              All items needed for professional installation with competitive
              pricing in Kenyan Shillings.
            </p>
          </div>

          <Card className="max-w-4xl mx-auto shadow-medium">
            <CardHeader className="bg-gradient-primary text-primary-foreground rounded-t-lg">
              <CardTitle className="text-2xl text-center">
                Nexora Access Control System
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-accent">
                    <tr>
                      <th className="text-left p-4 font-semibold">Component</th>
                      <th className="text-right p-4 font-semibold">
                        Price (KSh)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product, index) => (
                      <tr
                        key={index}
                        className="border-b border-border hover:bg-accent/30 transition-colors"
                      >
                        <td className="p-4">
                          <div className="flex items-center space-x-4">
                            <img
                              src={product.image}
                              alt={product.item}
                              className="w-16 h-16 object-cover rounded-lg border border-border"
                            />
                            <span className="font-medium">{product.item}</span>
                          </div>
                        </td>
                        <td className="p-4 text-right font-semibold">
                          {product.price}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-accent font-semibold text-lg">
                      <td className="p-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16"></div>
                          <span>Labour & Installation</span>
                        </div>
                      </td>
                      <td className="p-4 text-right">10,000</td>
                    </tr>
                    {/* <tr className="bg-gradient-primary text-primary-foreground font-bold text-xl">
                      <td className="p-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16"></div>
                          <span>Total System Cost</span>
                        </div>
                      </td>
                      <td className="p-4 text-right">48,300</td>
                    </tr> */}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-8">
            <Button
              size="lg"
              className="bg-emerald-500 hover:bg-emerald-600 shadow-medium"
              onClick={() =>
                window.open(
                  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    "Hi Nexora, I need a detailed quotation for the complete access control system. Please send me more information about pricing and installation."
                  )}`,
                  "_blank"
                )
              }
            >
              <img src={whatsapp} className="h-6 w-6" alt="whats-app" />
              Request Detailed Quotation
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-gradient-hero text-primary-foreground"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Secure Your Property?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Contact Nexora today for a free consultation and customized quote
              for your property.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="bg-primary-foreground/10 border-primary-foreground/20 text-center">
              <CardContent className="p-6">
                <Phone className="h-8 w-8 mx-auto mb-4 text-white" />
                <h3 className="font-semibold mb-2">Call Us</h3>
                <p className="text-primary-foreground/90">+254115 452 087</p>
              </CardContent>
            </Card>

            <Card className="bg-primary-foreground/10 border-primary-foreground/20 text-center">
              <CardContent className="p-6">
                <Mail className="h-8 w-8 mx-auto mb-4 text-white" />
                <h3 className="font-semibold mb-2">Email Us</h3>
                <p className="text-primary-foreground/90">info@nexora.co.ke</p>
              </CardContent>
            </Card>

            <Card className="bg-primary-foreground/10 border-primary-foreground/20 text-center">
              <CardContent className="p-6">
                <MapPin className="h-8 w-8 mx-auto mb-4 text-white" />
                <h3 className="font-semibold mb-2">Visit Us</h3>
                <p className="text-primary-foreground/90">Nairobi, Kenya</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="secondary"
              className="bg-emerald-500 text-white hover:bg-emerald/90 shadow-medium"
              onClick={() =>
                window.open(
                  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    whatsappMessage
                  )}`,
                  "_blank"
                )
              }
            >
              <img src={whatsapp} className="h-6 w-6" alt="whats-app" />
              Schedule Free Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Shield className="h-6 w-6" />
              <span className="text-xl font-bold">NEXORA SECURITY</span>
            </div>
            <p className="text-background/80 text-sm">
              © 2025 Nexora Security. Professional RFID & Fingerprint Access
              Control Solutions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
