import React from 'react';
import { Target, Users, BookOpen, TrendingUp, Award, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const AboutPage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Target className="h-4 w-4" />
              <span>UN Sustainable Development Goals</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About SDG Goal 4</h1>
            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
              Ensuring inclusive and equitable quality education and promoting
              lifelong learning opportunities for all.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                What is SDG Goal 4?
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Sustainable Development Goal 4 (SDG 4) is part of the 2030 Agenda for Sustainable Development
                adopted by all United Nations Member States in 2015. It aims to ensure inclusive and equitable
                quality education and promote lifelong learning opportunities for all.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Education is a fundamental human right and the foundation for peace, tolerance, human development,
                and sustainable development. Quality education empowers people, strengthens governance, and builds
                the skills needed to drive economic growth and reduce inequalities.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                <p className="text-blue-900 font-semibold">
                  "Education is the most powerful weapon which you can use to change the world."
                </p>
                <p className="text-blue-700 text-sm mt-2">— Nelson Mandela</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-8 text-white shadow-2xl">
              <h3 className="text-3xl font-bold mb-6">Key Targets</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <span className="text-blue-50">Free, equitable, and quality primary and secondary education</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <Users className="h-4 w-4" />
                  </div>
                  <span className="text-blue-50">Equal access to quality technical and vocational training</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <Award className="h-4 w-4" />
                  </div>
                  <span className="text-blue-50">Eliminate gender disparities and ensure inclusive education</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <span className="text-blue-50">Increase literacy and numeracy skills globally</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Statistics */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
              Education by the Numbers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="text-center border-2 hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 pb-8">
                  <p className="text-5xl font-bold text-blue-600 mb-2">260M</p>
                  <p className="text-gray-600 font-medium">Children out of school worldwide</p>
                </CardContent>
              </Card>
              
              <Card className="text-center border-2 hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 pb-8">
                  <p className="text-5xl font-bold text-indigo-600 mb-2">617M</p>
                  <p className="text-gray-600 font-medium">Youth lack basic literacy & numeracy</p>
                </CardContent>
              </Card>
              
              <Card className="text-center border-2 hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 pb-8">
                  <p className="text-5xl font-bold text-purple-600 mb-2">75%</p>
                  <p className="text-gray-600 font-medium">Of children not learning basic skills</p>
                </CardContent>
              </Card>
              
              <Card className="text-center border-2 hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 pb-8">
                  <p className="text-5xl font-bold text-pink-600 mb-2">2030</p>
                  <p className="text-gray-600 font-medium">Target year for achieving SDG 4</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* How TeachTogether Helps */}
          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              How TeachTogether Supports SDG 4
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-2xl">Volunteer Network</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    We connect skilled volunteers with learners, breaking down barriers to
                    quality education through free, accessible tutoring.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <div className="bg-indigo-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <BookOpen className="h-6 w-6 text-indigo-600" />
                  </div>
                  <CardTitle className="text-2xl">Diverse Subjects</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    From mathematics to languages, our platform covers a wide range of
                    subjects to meet diverse learning needs.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <Globe className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle className="text-2xl">Inclusive Access</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    Our platform is free and open to all, ensuring that financial constraints
                    don't limit access to quality education.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <div className="bg-pink-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <TrendingUp className="h-6 w-6 text-pink-600" />
                  </div>
                  <CardTitle className="text-2xl">Community Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    By fostering a culture of knowledge sharing, we build stronger communities
                    committed to lifelong learning.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;