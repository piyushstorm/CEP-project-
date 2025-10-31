import React, { useState, useEffect } from 'react';
import { Search, Mail, BookOpen, Calendar, User, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const FindTutorsPage = () => {
  const [tutors, setTutors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');

  useEffect(() => {
    // Load tutors from localStorage
    const storedTutors = JSON.parse(localStorage.getItem('tutors') || '[]');
    setTutors(storedTutors);
  }, []);

  // Get unique subjects for filter
  const uniqueSubjects = ['all', ...new Set(tutors.map(tutor => tutor.subject))];

  // Filter tutors based on search and subject
  const filteredTutors = tutors.filter(tutor => {
    const matchesSearch = 
      tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutor.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tutor.bio && tutor.bio.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesSubject = filterSubject === 'all' || tutor.subject === filterSubject;
    
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-6">
            <BookOpen className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find Your Perfect Tutor
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse our community of passionate volunteer tutors ready to help you learn
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <Card className="border-2 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search Bar */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by name, subject, or keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
                </div>

                {/* Subject Filter */}
                <div className="relative md:w-64">
                  <Filter className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                  <select
                    value={filterSubject}
                    onChange={(e) => setFilterSubject(e.target.value)}
                    className="w-full pl-10 h-12 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {uniqueSubjects.map(subject => (
                      <option key={subject} value={subject}>
                        {subject === 'all' ? 'All Subjects' : subject}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Results Count */}
              <div className="mt-4 text-sm text-gray-600">
                Showing <span className="font-semibold text-blue-600">{filteredTutors.length}</span> tutor{filteredTutors.length !== 1 ? 's' : ''}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tutors Grid */}
        {filteredTutors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTutors.map(tutor => (
              <Card key={tutor.id} className="border-2 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-blue-600" />
                    </div>
                    <Badge className="bg-blue-600 text-white">{tutor.subject}</Badge>
                  </div>
                  <CardTitle className="text-xl">{tutor.name}</CardTitle>
                  <CardDescription className="flex items-center text-base">
                    <Mail className="h-4 w-4 mr-2" />
                    {tutor.email}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {tutor.availability && (
                    <div className="flex items-start mb-3">
                      <Calendar className="h-4 w-4 text-gray-500 mr-2 mt-0.5" />
                      <span className="text-sm text-gray-600">{tutor.availability}</span>
                    </div>
                  )}
                  
                  {tutor.bio && (
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                      {tutor.bio}
                    </p>
                  )}
                  
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                    onClick={() => window.location.href = `mailto:${tutor.email}`}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Tutor
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-2">
            <CardContent className="py-16 text-center">
              <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {tutors.length === 0 ? 'No Tutors Yet' : 'No Tutors Found'}
              </h3>
              <p className="text-gray-600 mb-6">
                {tutors.length === 0 
                  ? 'Be the first to register as a tutor and help students learn!'
                  : 'Try adjusting your search or filter criteria.'}
              </p>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => window.location.href = '/register'}
              >
                <User className="mr-2 h-4 w-4" />
                Register as Tutor
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default FindTutorsPage;