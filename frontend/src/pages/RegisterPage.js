import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Mail, User, BookOpen, Calendar, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'tutor',
    subject: '',
    availability: '',
    bio: ''
  });

  const subjects = [
    'Mathematics',
    'Science',
    'English',
    'History',
    'Geography',
    'Physics',
    'Chemistry',
    'Biology',
    'Computer Science',
    'Languages',
    'Arts',
    'Music',
    'Other'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.email || !formData.subject) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Get existing data from localStorage
    const existingTutors = JSON.parse(localStorage.getItem('tutors') || '[]');
    const existingStudents = JSON.parse(localStorage.getItem('students') || '[]');

    // Create new entry
    const newEntry = {
      id: Date.now().toString(),
      ...formData,
      registeredAt: new Date().toISOString()
    };

    // Save based on role
    if (formData.role === 'tutor') {
      existingTutors.push(newEntry);
      localStorage.setItem('tutors', JSON.stringify(existingTutors));
    } else {
      existingStudents.push(newEntry);
      localStorage.setItem('students', JSON.stringify(existingStudents));
    }

    // Show success message
    toast({
      title: "Registration Successful!",
      description: `Welcome ${formData.name}! Your profile has been created as a ${formData.role}.`,
      duration: 5000
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      role: 'tutor',
      subject: '',
      availability: '',
      bio: ''
    });

    // Navigate to find tutors page after 1.5 seconds
    setTimeout(() => {
      navigate('/find-tutors');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-6">
            <UserPlus className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Join TeachTogether
          </h1>
          <p className="text-xl text-gray-600">
            Register as a tutor or student and become part of our learning community
          </p>
        </div>

        <Card className="border-2 shadow-xl">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl">Registration Form</CardTitle>
            <CardDescription className="text-base">
              Fill in your details below to get started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Role Selection */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">I want to register as:</Label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, role: 'tutor' }))}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.role === 'tutor'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <BookOpen className="h-6 w-6 mx-auto mb-2" />
                    <span className="font-semibold">Tutor</span>
                    <p className="text-xs mt-1 opacity-75">Share your knowledge</p>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, role: 'student' }))}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.role === 'student'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <User className="h-6 w-6 mx-auto mb-2" />
                    <span className="font-semibold">Student</span>
                    <p className="text-xs mt-1 opacity-75">Start learning</p>
                  </button>
                </div>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base font-semibold">
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="pl-10 h-12 text-base"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base font-semibold">
                  Email Address <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="pl-10 h-12 text-base"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-base font-semibold">
                  {formData.role === 'tutor' ? 'Subject You Can Teach' : 'Subject You Want to Learn'} <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <BookOpen className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full pl-10 h-12 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select a subject</option>
                    {subjects.map(subject => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Availability (for tutors) */}
              {formData.role === 'tutor' && (
                <div className="space-y-2">
                  <Label htmlFor="availability" className="text-base font-semibold">
                    Availability
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="availability"
                      name="availability"
                      type="text"
                      placeholder="e.g., Weekends, Evenings, Monday-Friday"
                      value={formData.availability}
                      onChange={handleChange}
                      className="pl-10 h-12 text-base"
                    />
                  </div>
                </div>
              )}

              {/* Bio */}
              <div className="space-y-2">
                <Label htmlFor="bio" className="text-base font-semibold">
                  {formData.role === 'tutor' ? 'About You / Teaching Experience' : 'Learning Goals'}
                </Label>
                <Textarea
                  id="bio"
                  name="bio"
                  placeholder={formData.role === 'tutor' 
                    ? 'Tell students about your background and teaching approach...'
                    : 'What do you hope to learn and achieve?...'}
                  value={formData.bio}
                  onChange={handleChange}
                  className="min-h-32 text-base"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 text-base font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]"
              >
                <CheckCircle className="mr-2 h-5 w-5" />
                Complete Registration
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Already registered? <a href="/find-tutors" className="text-blue-600 hover:text-blue-700 font-semibold">Find tutors here</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;