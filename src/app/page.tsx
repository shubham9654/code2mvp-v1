"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Menu, 
  X, 
  Star, 
  CheckCircle, 
  Clock, 
  Users, 
  Zap, 
  Globe, 
  Smartphone,
  Lightbulb,
  Code,
  Rocket,
  MessageSquare,
  Shield,
  Award,
  TrendingUp,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Facebook,
  Instagram
} from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [stars, setStars] = useState<Array<{ left: string; top: string; delay: string; opacity: number }>>([]);

  useEffect(() => {
    // Generate stars only on client side to avoid hydration mismatch
    setStars(
      Array.from({ length: 100 }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        opacity: Math.random() * 0.8 + 0.2
      }))
    );
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-blue-900/20 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-blue-800/30 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">Code2MVP</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a href="#home" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Home</a>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">About</a>
              <a href="#services" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Services</a>
              <a href="#process" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Process</a>
              <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">Testimonials</a>
              <a href="#faq" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">FAQ</a>
            </div>

            <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
              <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white text-sm lg:text-base">
                Sign In
              </Button>
              <Button className="bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0 text-sm lg:text-base px-3 lg:px-4" size="sm">
                Schedule Call
              </Button>
            </div>

            <button 
              className="md:hidden text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-md border-b border-blue-800/30">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-300 hover:text-white text-base">Home</a>
              <a href="#about" className="block px-3 py-2 text-gray-300 hover:text-white text-base">About</a>
              <a href="#services" className="block px-3 py-2 text-gray-300 hover:text-white text-base">Services</a>
              <a href="#process" className="block px-3 py-2 text-gray-300 hover:text-white text-base">Process</a>
              <a href="#testimonials" className="block px-3 py-2 text-gray-300 hover:text-white text-base">Testimonials</a>
              <a href="#faq" className="block px-3 py-2 text-gray-300 hover:text-white text-base">FAQ</a>
              <div className="px-3 py-2 space-y-2">
                <Button variant="outline" size="sm" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">Sign In</Button>
                <Button className="bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white w-full border-0" size="sm">
                  Schedule Call
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background with stars and earth */}
        <div className="absolute inset-0 gradient-starfield">
          <div className="absolute inset-0">
            {/* Stars */}
            {stars.map((star, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  left: star.left,
                  top: star.top,
                  animationDelay: star.delay,
                  opacity: star.opacity
                }}
              />
            ))}
            {/* Earth silhouette */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-linear-to-t from-blue-600/10 via-transparent to-transparent rounded-full blur-3xl"></div>
            {/* Additional gradient overlays */}
            <div className="absolute top-0 left-0 w-full h-full bg-linear-to-br from-purple-900/10 via-transparent to-blue-900/10"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-4 sm:space-y-6">
              <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="italic text-blue-400 block sm:inline">Idea</span>
                <span className="mx-2 sm:mx-4 text-blue-300">·</span>
                <span className="text-blue-200 block sm:inline">Prototype</span>
                <span className="mx-2 sm:mx-4 text-blue-100">·</span>
                <span className="text-blue-50 block sm:inline">MVP</span>
              </h1>
              <p className="hero-subtitle text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Where Ideas Meet Code—and Investors Meet You.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg px-8 py-6 w-full sm:w-auto min-h-[56px]">
                Let's Build Together!
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white w-full sm:w-auto min-h-[56px]">
                View Our Work
              </Button>
            </div>
          </div>

          {/* Transportation icons showing progression */}
          <div className="mt-12 sm:mt-16 flex flex-wrap justify-center items-center space-x-2 sm:space-x-4 md:space-x-8">
            <div className="text-gray-400 flex flex-col items-center">
              <div className="text-2xl sm:text-3xl md:text-[70px] mb-2">🛹</div>
              <span className="text-xs sm:text-sm">Start</span>
            </div>
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-500 hidden sm:block" />
            <div className="text-gray-400 flex flex-col items-center">
              <div className="text-2xl sm:text-3xl md:text-[80px] mb-2">🚲</div>
              <span className="text-xs sm:text-sm">Build</span>
            </div>
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-500 hidden sm:block" />
            <div className="text-gray-400 flex flex-col items-center">
              <div className="text-2xl sm:text-3xl md:text-[80px] mb-2">🏍️</div>
              <span className="text-xs sm:text-sm">Scale</span>
            </div>
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-500 hidden sm:block" />
            <div className="text-gray-400 flex flex-col items-center">
              <div className="text-2xl sm:text-3xl md:text-[80px] mb-2">🚗</div>
              <span className="text-xs sm:text-sm">Launch</span>
            </div>
          </div>
        </div>
      </section>

      {/* Three Stage Process */}
      <section id="about" className="section-padding py-12 sm:py-16 lg:py-20 bg-linear-to-b from-slate-800/50 to-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <Card className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm p-4 sm:p-6 text-center hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-linear-to-br from-blue-600/30 to-blue-700/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-white">Idea</h3>
                <p className="text-gray-300 mb-4 text-sm sm:text-base">Have a groundbreaking idea but not sure where to start?</p>
                <p className="text-xs sm:text-sm text-gray-400">Main Purpose: Validate your concept and ensure it's worth investing in.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-800/30 backdrop-blur-sm p-4 sm:p-6 text-center hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-linear-to-br from-purple-600/30 to-purple-700/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-white">Prototype</h3>
                <p className="text-gray-300 mb-4 text-sm sm:text-base">Need to demonstrate your concept to stakeholders?</p>
                <p className="text-xs sm:text-sm text-gray-400">Main Purpose: Create a working model to showcase your idea's potential.</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-green-800/30 backdrop-blur-sm p-4 sm:p-6 text-center hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-linear-to-br from-green-600/30 to-green-700/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Rocket className="w-6 h-6 sm:w-8 sm:h-8 text-green-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-white">MVP</h3>
                <p className="text-gray-300 mb-4 text-sm sm:text-base">Ready to launch your product to real users?</p>
                <p className="text-xs sm:text-sm text-gray-400">Main Purpose: Build a minimum viable product for market validation.</p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 sm:mt-16 text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-white">About Us</h2>
            <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed">
              We are a team of passionate developers and designers dedicated to transforming innovative ideas into reality. 
              With expertise across the full development stack, we help startups and established companies build products that users love.
            </p>
            <Button variant="outline" size="lg" className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white">
              More About Us
            </Button>
          </div>
        </div>
      </section>

      {/* Features & Tech Stack */}
      <section id="services" className="section-padding py-12 sm:py-16 lg:py-20 bg-linear-to-b from-slate-900/50 to-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Growth-oriented TechStack</h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Code2MVP leverages cutting-edge technologies to build scalable, performant applications that drive business growth.
            </p>
          </div>

          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
            {[
              "Content Ideas", "Writer's Assist", "Quality Control", 
              "Faster Workflow", "SEO Optimization", "Cloud Deployment"
            ].map((feature, index) => (
              <Badge key={index} variant="secondary" className="px-3 sm:px-4 py-2 text-xs sm:text-sm bg-slate-700/50 text-gray-300 border border-gray-600 hover:bg-slate-700/70">
                <Star className="w-3 h-3 mr-1 text-yellow-500" />
                {feature}
              </Badge>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <Card className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-blue-600/30 to-blue-700/30 rounded-lg flex items-center justify-center mb-4">
                  <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">Custom Designs</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  Tailored user interfaces that reflect your brand identity and resonate with your target audience.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-green-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-green-600/30 to-green-700/30 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">Fast Performance</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  Optimized code and infrastructure ensuring lightning-fast load times and smooth user experiences.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-purple-600/30 to-purple-700/30 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">SEO Friendly</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  Built with search engine optimization in mind to help your product rank higher and attract organic traffic.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* MVP Development Process */}
      <section id="process" className="section-padding py-12 sm:py-16 lg:py-20 bg-linear-to-b from-slate-800/50 to-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">Your MVP Development Process</h2>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                We follow a structured approach to transform your idea into a market-ready product. 
                Our process ensures transparency, collaboration, and timely delivery.
              </p>
              
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-linear-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm sm:text-base">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-white text-base sm:text-lg">Discovery and Idea Germination</h4>
                    <p className="text-gray-300 text-sm sm:text-base">Understanding your vision, market research, and feasibility analysis.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-linear-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm sm:text-base">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-white text-base sm:text-lg">Design and Prototyping</h4>
                    <p className="text-gray-300 text-sm sm:text-base">Creating wireframes, mockups, and interactive prototypes.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-linear-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm sm:text-base">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-white text-base sm:text-lg">Development and Testing</h4>
                    <p className="text-gray-300 text-sm sm:text-base">Building the MVP with agile methodology and continuous testing.</p>
                  </div>
                </div>
              </div>

              <Button className="bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0" size="lg">
                Schedule a Call
              </Button>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <div className="bg-linear-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-2xl p-6 sm:p-8 backdrop-blur-sm border border-blue-800/30">
                <div className="bg-black/70 rounded-xl p-4 sm:p-6 max-w-xs mx-auto border border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-4 h-4 sm:w-6 sm:h-6 bg-gray-600 rounded"></div>
                    <div className="text-white text-xs sm:text-sm font-medium">Five.ai</div>
                    <div className="w-4 h-4 sm:w-6 sm:h-6 bg-gray-600 rounded"></div>
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    <div className="h-12 sm:h-16 bg-gray-700 rounded"></div>
                    <div className="h-8 sm:h-12 bg-gray-700 rounded"></div>
                    <div className="flex justify-between text-white text-xs sm:text-sm">
                      <span>8.4</span>
                      <span>⭐⭐⭐⭐</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Code2MVP Stands Out */}
      <section className="section-padding py-12 sm:py-16 lg:py-20 bg-linear-to-b from-slate-900/50 to-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Why Code2MVP Stands Out</h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We combine technical expertise with business acumen to deliver solutions that drive real results.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <Card className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400 mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">Expert Team</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  Dedicated professionals with expertise in cutting-edge web design & development.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-green-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <MessageSquare className="w-6 h-6 sm:w-8 sm:h-8 text-green-400 mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">Client-Centric Approach</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  Tailoring solutions to meet your unique business needs and exceed expectations.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400 mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">Proven Experience</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  Years of successfully delivering impactful web solutions across diverse industries.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-yellow-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-400 mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">Timely Delivery</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  Meeting deadlines consistently without compromising on quality or precision.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-red-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <Smartphone className="w-6 h-6 sm:w-8 sm:h-8 text-red-400 mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">Responsive Solutions</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  Ensuring seamless performance across all devices for optimal user experience.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-indigo-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-400 mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">Transparent Communication</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  Clear, open lines of communication throughout every stage of your project.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section-padding py-12 sm:py-16 lg:py-20 bg-linear-to-b from-slate-800/50 to-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Testimonial</h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-2">Our Clients Love To Use Our Products.</p>
            <p className="text-base sm:text-lg text-gray-400">Free Up Your Time to Focus on What Matters Most</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[1, 2, 3].map((item) => (
              <Card key={item} className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
                <CardContent className="pt-4 sm:pt-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 italic text-sm sm:text-base leading-relaxed">
                    "Code2MVP truly understood our brand vision and helped us create a marketing strategy that delivered exceptional results. Their team's expertise and dedication made all the difference."
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-600 rounded-full mr-3 sm:mr-4"></div>
                    <div>
                      <p className="font-semibold text-white text-sm sm:text-base">Andrew Colley</p>
                      <p className="text-xs sm:text-sm text-gray-400">ADAMA Software</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="section-padding py-12 sm:py-16 lg:py-20 bg-linear-to-b from-slate-900/50 to-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-white leading-tight">
            Be the First to get update by Joining Our Waitlist!
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-12">
            Get notified on the Release
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
            <Card className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-blue-600/30 to-blue-700/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2 text-white text-sm sm:text-base">Priority Support</h3>
                <p className="text-xs sm:text-sm text-gray-400">Early adopter priority support</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-purple-600/30 to-purple-700/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Star className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
                </div>
                <h3 className="font-semibold mb-2 text-white text-sm sm:text-base">Exclusive Features</h3>
                <p className="text-xs sm:text-sm text-gray-400">First access to premium features</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-green-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-green-600/30 to-green-700/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
                </div>
                <h3 className="font-semibold mb-2 text-white text-sm sm:text-base">Beta Access</h3>
                <p className="text-xs sm:text-sm text-gray-400">First to test new features</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-yellow-800/30 backdrop-blur-sm p-4 sm:p-6 hover:bg-slate-800/70 transition-all duration-300 card-mobile">
              <CardContent className="pt-4 sm:pt-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-br from-yellow-600/30 to-yellow-700/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
                </div>
                <h3 className="font-semibold mb-2 text-white text-sm sm:text-base">Personalized Assistance</h3>
                <p className="text-xs sm:text-sm text-gray-400">Team custom guidance</p>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-md mx-auto w-full">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-slate-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
              />
              <Button className="bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0 w-full sm:w-auto">
                Join Waitlist
              </Button>
            </div>
          </div>

          <div className="flex justify-center space-x-4 sm:space-x-6 mt-8 sm:mt-12">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-padding py-12 sm:py-16 lg:py-20 bg-linear-to-b from-slate-800/50 to-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">FAQs</h2>
            <p className="text-lg sm:text-xl text-gray-300">We've got the answers</p>
            <p className="text-base sm:text-lg text-gray-400">Free Up Your Time to Focus on What Matters Most</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm">
              <AccordionTrigger className="text-left px-4 sm:px-6 text-white hover:text-blue-300">
                Can I use Code2MVP for commercial purposes?
              </AccordionTrigger>
              <AccordionContent className="px-4 sm:px-6 pb-6 text-gray-300 text-sm sm:text-base">
                Yes, absolutely! Code2MVP is designed for commercial use. We help businesses build MVPs and prototypes that are ready for commercial deployment. Our solutions are scalable and production-ready.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm">
              <AccordionTrigger className="text-left px-4 sm:px-6 text-white hover:text-blue-300">
                How long does it take to build an MVP?
              </AccordionTrigger>
              <AccordionContent className="px-4 sm:px-6 pb-6 text-gray-300 text-sm sm:text-base">
                The timeline varies based on complexity, but typically ranges from 8-16 weeks. We'll provide a detailed timeline after understanding your specific requirements.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm">
              <AccordionTrigger className="text-left px-4 sm:px-6 text-white hover:text-blue-300">
                What technologies do you use?
              </AccordionTrigger>
              <AccordionContent className="px-4 sm:px-6 pb-6 text-gray-300 text-sm sm:text-base">
                We work with modern tech stacks including React, Next.js, Node.js, Python, and cloud platforms like AWS and Vercel. We choose the best technology based on your project requirements.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm">
              <AccordionTrigger className="text-left px-4 sm:px-6 text-white hover:text-blue-300">
                Do you provide ongoing support?
              </AccordionTrigger>
              <AccordionContent className="px-4 sm:px-6 pb-6 text-gray-300 text-sm sm:text-base">
                Yes, we offer various support packages including maintenance, updates, and feature enhancements after the initial MVP launch.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm">
              <AccordionTrigger className="text-left px-4 sm:px-6 text-white hover:text-blue-300">
                What's your pricing model?
              </AccordionTrigger>
              <AccordionContent className="px-4 sm:px-6 pb-6 text-gray-300 text-sm sm:text-base">
                We offer flexible pricing models including fixed-price projects and hourly rates. Contact us for a custom quote based on your specific needs.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-slate-800/50 border-blue-800/30 backdrop-blur-sm">
              <AccordionTrigger className="text-left px-4 sm:px-6 text-white hover:text-blue-300">
                Can you help with funding and investor connections?
              </AccordionTrigger>
              <AccordionContent className="px-4 sm:px-6 pb-6 text-gray-300 text-sm sm:text-base">
                While we don't directly provide funding, we can help you prepare your pitch and connect you with our network of investors and accelerators.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="gradient-dark-blue text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-linear-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl">Code2MVP</span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Revolutionize the development industry by making high-quality product development faster.
              </p>
              <div className="flex space-x-3 sm:space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Services</h4>
              <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
                <li><a href="#" className="hover:text-white transition-colors">Web Development</a></li>
                <li><a href="#" className="hover:text-white transition-colors">UI/UX Design</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mobile Development</a></li>
                <li><a href="#" className="hover:text-white transition-colors">MVP Development</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Consulting</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Company</h4>
              <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Contact Info</h4>
              <div className="space-y-3 text-gray-300 text-sm sm:text-base">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>contact@code2mvp.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+91 9953441831</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Delhi, India</span>
                </div>
              </div>
            </div>
          </div>

          <Separator className="bg-gray-700 mb-8" />

          <div className="text-center text-gray-400 text-sm sm:text-base">
            <p>© 2025 Copyright - Code2MVP</p>
          </div>
        </div>
      </footer>
    </div>
  );
}