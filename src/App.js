import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '@/App.css';
import RegisterPage from './pages/RegisterPage';
import SubmitAssessment from "./pages/SubmitAssessment";

// Import UI components
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

// Chart components
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';

// Icons
import { ChevronLeft, ChevronRight, Trophy, AlertTriangle, TrendingUp, User, Brain, Target, BookOpen, Clock, Activity, LogIn, Home, BarChart3, Users, CheckCircle } from 'lucide-react';

// ✅ Works both locally & on Netlify (CRA-compatible)
const API = process.env.REACT_APP_BACKEND_URL
  ? `${process.env.REACT_APP_BACKEND_URL}/api`
  : "http://127.0.0.1:8000/api";



// Assessment Form Component
const AssessmentForm = () => {
  const navigate = useNavigate();
  const [currentSection, setCurrentSection] = useState(-1);
  const [playerName, setPlayerName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    opening: {
      white_openings: '',
      black_openings: '',
      preparation_depth: 5,
      opening_study_time: 60,
      favorite_opening: '',
      opening_weaknesses: '',
      opening_study_resources: ''
    },
    middlegame: {
      calculation_ability: 5,
      tactical_vision: 5,
      middlegame_study_time: 60,
      main_problems: '',
      pattern_recognition: '',
      strategic_understanding: '',
      piece_coordination: '',
      attack_defense_balance: ''
    },
    endgame: {
      endgame_calculation: 5,
      theoretical_knowledge: 5,
      endgame_study_time: 60,
      endgame_intuition: '',
      practical_application: '',
      pawn_endgames: 5,
      rook_endgames: 5,
      bishop_endgames: 5,
      knight_endgames: 5,
      queen_endgames: 5
    },
    psychology: {
      confidence_level: 5,
      motivation_level: 5,
      focus_duration: 30,
      anxiety_management: '',
      pressure_handling: '',
      tilt_recovery: '',
      competitive_mindset: '',
      mental_preparation: '',
      self_evaluation_skills: ''
    },
    study_habits: {
      daily_study_time: 60,
      study_consistency: 5,
      preferred_methods: '',
      analysis_habits: '',
      game_review_frequency: '',
      coach_interaction: '',
      goal_setting: '',
      study_resources: ''
    },
    general: {
      physical_stamina: 5,
      sleep_before_games: 8,
      nutrition_habits: '',
      exercise_routine: '',
      technology_usage: '',
      tournament_purpose: '',
      additional_notes: ''
    }
  });

  const sections = [
    { id: 'opening', title: 'Opening Phase', icon: <Target className="w-6 h-6" /> },
    { id: 'middlegame', title: 'Middlegame Phase', icon: <Brain className="w-6 h-6" /> },
    { id: 'endgame', title: 'Endgame Phase', icon: <Trophy className="w-6 h-6" /> },
    { id: 'psychology', title: 'Psychology & Mindset', icon: <Activity className="w-6 h-6" /> },
    { id: 'study_habits', title: 'Study Habits', icon: <BookOpen className="w-6 h-6" /> },
    { id: 'general', title: 'General Assessment', icon: <Clock className="w-6 h-6" /> }
  ];

  const updateFormData = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSubmit = async () => {
  if (!playerName.trim()) {
    alert('Please enter player name');
    return;
  }

  setIsSubmitting(true);
  try {
    const assessmentData = {
      player_name: playerName,
      ...formData,
    };

    console.log("🚀 Submitting assessment:", assessmentData);
    console.log("📡 Sending to:", `${API}/assessments`);

    const response = await axios.post(`${API}/assessments`, assessmentData);
    console.log("✅ Submitted successfully:", response.data);

    setSubmitted(true);
  } catch (error) {
    console.error("❌ Submission error:", error.response?.data || error);
    alert(error.response?.data?.detail || "Failed to submit assessment.");
  }
  setIsSubmitting(false);
};


  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl text-center border-0 shadow-xl backdrop-blur-sm bg-white/80">
          <CardContent className="p-12">
            <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Assessment Submitted Successfully!</h2>
            <p className="text-lg text-gray-600 mb-8">Thank you, <span className="font-semibold text-emerald-600">{playerName}</span>. Your assessment has been submitted.</p>
            
            <div className="space-y-4 text-left bg-emerald-50 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-emerald-800 text-lg">What happens next?</h3>
              <ul className="space-y-2 text-emerald-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Your coach will review your assessment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Personalized training recommendations will be prepared
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Monthly follow-ups to track your progress
                </li>
              </ul>
            </div>
            
            <div className="flex gap-4 justify-center">
              <Button 
                onClick={() => navigate('/')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 text-lg"
                data-testid="return-home-btn"
              >
                <Home className="w-5 h-5 mr-2" />
                Return Home
              </Button>
              <Button 
                onClick={() => {
                  setSubmitted(false);
                  setCurrentSection(0);
                  setPlayerName('');
                  setFormData({
                    opening: {
                      white_openings: '',
                      black_openings: '',
                      preparation_depth: 5,
                      opening_study_time: 60,
                      favorite_opening: '',
                      opening_weaknesses: '',
                      opening_study_resources: ''
                    },
                    middlegame: {
                      calculation_ability: 5,
                      tactical_vision: 5,
                      middlegame_study_time: 60,
                      main_problems: '',
                      pattern_recognition: '',
                      strategic_understanding: '',
                      piece_coordination: '',
                      attack_defense_balance: ''
                    },
                    endgame: {
                      endgame_calculation: 5,
                      theoretical_knowledge: 5,
                      endgame_study_time: 60,
                      endgame_intuition: '',
                      practical_application: '',
                      pawn_endgames: 5,
                      rook_endgames: 5,
                      bishop_endgames: 5,
                      knight_endgames: 5,
                      queen_endgames: 5
                    },
                    psychology: {
                      confidence_level: 5,
                      motivation_level: 5,
                      focus_duration: 30,
                      anxiety_management: '',
                      pressure_handling: '',
                      tilt_recovery: '',
                      competitive_mindset: '',
                      mental_preparation: '',
                      self_evaluation_skills: ''
                    },
                    study_habits: {
                      daily_study_time: 60,
                      study_consistency: 5,
                      preferred_methods: '',
                      analysis_habits: '',
                      game_review_frequency: '',
                      coach_interaction: '',
                      goal_setting: '',
                      study_resources: ''
                    },
                    general: {
                      physical_stamina: 5,
                      sleep_before_games: 8,
                      nutrition_habits: '',
                      exercise_routine: '',
                      technology_usage: '',
                      tournament_purpose: '',
                      additional_notes: ''
                    }
                  });
                }}
                variant="outline"
                className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-3 text-lg"
                data-testid="new-assessment-btn"
              >
                <User className="w-5 h-5 mr-2" />
                New Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const renderSection = () => {
    const section = sections[currentSection];
    const sectionId = section.id;
    const sectionData = formData[sectionId];

    return (
        <Card className="border-0 shadow-xl backdrop-blur-sm bg-white/90">
        <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-t-lg">
          <div className="flex items-center gap-3">
            {section.icon}
            <CardTitle className="text-2xl">{section.title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          {sectionId === 'opening' && (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="white_openings" className="text-sm font-semibold text-gray-700">White Openings (What do you play?)</Label>
                  <Input
                    id="white_openings"
                    value={sectionData.white_openings}
                    onChange={(e) => updateFormData(sectionId, 'white_openings', e.target.value)}
                    placeholder="e.g., Italian Game, Queen's Gambit"
                    className="mt-2"
                    data-testid="white-openings-input"
                  />
                </div>
                <div>
                  <Label htmlFor="black_openings" className="text-sm font-semibold text-gray-700">Black Openings (What do you play?)</Label>
                  <Input
                    id="black_openings"
                    value={sectionData.black_openings}
                    onChange={(e) => updateFormData(sectionId, 'black_openings', e.target.value)}
                    placeholder="e.g., Sicilian Defense, French Defense"
                    className="mt-2"
                    data-testid="black-openings-input"
                  />
                </div>
              </div>
              
              <div>
                <Label className="text-sm font-semibold text-gray-700">Preparation Depth (1-20 moves): {sectionData.preparation_depth}</Label>
                <Slider
                  value={[sectionData.preparation_depth]}
                  onValueChange={([value]) => updateFormData(sectionId, 'preparation_depth', value)}
                  max={20}
                  min={1}
                  step={1}
                  className="mt-3"
                  data-testid="preparation-depth-slider"
                />
              </div>
              
              <div>
                <Label className="text-sm font-semibold text-gray-700">Opening Study Time (minutes/week): {sectionData.opening_study_time}</Label>
                <Slider
                  value={[sectionData.opening_study_time]}
                  onValueChange={([value]) => updateFormData(sectionId, 'opening_study_time', value)}
                  max={600}
                  min={0}
                  step={15}
                  className="mt-3"
                  data-testid="opening-study-time-slider"
                />
              </div>
              
              <div>
                <Label htmlFor="favorite_opening" className="text-sm font-semibold text-gray-700">What's Your Favorite Opening?</Label>
                <Input
                  id="favorite_opening"
                  value={sectionData.favorite_opening}
                  onChange={(e) => updateFormData(sectionId, 'favorite_opening', e.target.value)}
                  placeholder="Tell us about your favorite opening and why"
                  className="mt-2"
                  data-testid="favorite-opening-input"
                />
              </div>
              
              <div>
                <Label htmlFor="opening_weaknesses" className="text-sm font-semibold text-gray-700">Opening Weaknesses & Areas for Improvement</Label>
                <Textarea
                  id="opening_weaknesses"
                  value={sectionData.opening_weaknesses}
                  onChange={(e) => updateFormData(sectionId, 'opening_weaknesses', e.target.value)}
                  placeholder="Describe areas where you struggle in the opening"
                  className="mt-2 h-24"
                  data-testid="opening-weaknesses-textarea"
                />
              </div>
              
              <div>
                <Label htmlFor="opening_study_resources" className="text-sm font-semibold text-gray-700">Opening Study Resources</Label>
                <Textarea
                  id="opening_study_resources"
                  value={sectionData.opening_study_resources}
                  onChange={(e) => updateFormData(sectionId, 'opening_study_resources', e.target.value)}
                  placeholder="Books, databases, or courses you use for opening study"
                  className="mt-2 h-24"
                  data-testid="opening-study-resources-textarea"
                />
              </div>
            </>
          )}
          
          {sectionId === 'middlegame' && (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Calculation Ability (1-10): {sectionData.calculation_ability}</Label>
                  <Slider
                    value={[sectionData.calculation_ability]}
                    onValueChange={([value]) => updateFormData(sectionId, 'calculation_ability', value)}
                    max={10}
                    min={1}
                    step={1}
                    className="mt-3"
                    data-testid="calculation-ability-slider"
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Tactical Vision (1-10): {sectionData.tactical_vision}</Label>
                  <Slider
                    value={[sectionData.tactical_vision]}
                    onValueChange={([value]) => updateFormData(sectionId, 'tactical_vision', value)}
                    max={10}
                    min={1}
                    step={1}
                    className="mt-3"
                    data-testid="tactical-vision-slider"
                  />
                </div>
              </div>
              
              <div>
                <Label className="text-sm font-semibold text-gray-700">Middlegame Study Time (minutes/week): {sectionData.middlegame_study_time}</Label>
                <Slider
                  value={[sectionData.middlegame_study_time]}
                  onValueChange={([value]) => updateFormData(sectionId, 'middlegame_study_time', value)}
                  max={600}
                  min={0}
                  step={15}
                  className="mt-3"
                  data-testid="middlegame-study-time-slider"
                />
              </div>
              
              <div>
                <Label htmlFor="main_problems" className="text-sm font-semibold text-gray-700">Main Problems in Middlegame</Label>
                <Textarea
                  id="main_problems"
                  value={sectionData.main_problems}
                  onChange={(e) => updateFormData(sectionId, 'main_problems', e.target.value)}
                  placeholder="Describe your main challenges in middlegame positions"
                  className="mt-2 h-24"
                  data-testid="main-problems-textarea"
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="pattern_recognition" className="text-sm font-semibold text-gray-700">Pattern Recognition Skills</Label>
                  <Textarea
                    id="pattern_recognition"
                    value={sectionData.pattern_recognition}
                    onChange={(e) => updateFormData(sectionId, 'pattern_recognition', e.target.value)}
                    placeholder="How well do you recognize tactical and positional patterns?"
                    className="mt-2 h-24"
                    data-testid="pattern-recognition-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="strategic_understanding" className="text-sm font-semibold text-gray-700">Strategic Understanding</Label>
                  <Textarea
                    id="strategic_understanding"
                    value={sectionData.strategic_understanding}
                    onChange={(e) => updateFormData(sectionId, 'strategic_understanding', e.target.value)}
                    placeholder="How comfortable are you with long-term planning?"
                    className="mt-2 h-24"
                    data-testid="strategic-understanding-textarea"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="piece_coordination" className="text-sm font-semibold text-gray-700">Piece Coordination</Label>
                  <Textarea
                    id="piece_coordination"
                    value={sectionData.piece_coordination}
                    onChange={(e) => updateFormData(sectionId, 'piece_coordination', e.target.value)}
                    placeholder="How well do you coordinate your pieces?"
                    className="mt-2 h-24"
                    data-testid="piece-coordination-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="attack_defense_balance" className="text-sm font-semibold text-gray-700">Attack vs Defense Balance</Label>
                  <Textarea
                    id="attack_defense_balance"
                    value={sectionData.attack_defense_balance}
                    onChange={(e) => updateFormData(sectionId, 'attack_defense_balance', e.target.value)}
                    placeholder="How do you balance attacking and defensive play?"
                    className="mt-2 h-24"
                    data-testid="attack-defense-balance-textarea"
                  />
                </div>
              </div>
            </>
          )}
          
          {sectionId === 'endgame' && (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Endgame Calculation (1-10): {sectionData.endgame_calculation}</Label>
                  <Slider
                    value={[sectionData.endgame_calculation]}
                    onValueChange={([value]) => updateFormData(sectionId, 'endgame_calculation', value)}
                    max={10}
                    min={1}
                    step={1}
                    className="mt-3"
                    data-testid="endgame-calculation-slider"
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Theoretical Knowledge (1-10): {sectionData.theoretical_knowledge}</Label>
                  <Slider
                    value={[sectionData.theoretical_knowledge]}
                    onValueChange={([value]) => updateFormData(sectionId, 'theoretical_knowledge', value)}
                    max={10}
                    min={1}
                    step={1}
                    className="mt-3"
                    data-testid="theoretical-knowledge-slider"
                  />
                </div>
              </div>
              
              <div>
                <Label className="text-sm font-semibold text-gray-700">Endgame Study Time (minutes/week): {sectionData.endgame_study_time}</Label>
                <Slider
                  value={[sectionData.endgame_study_time]}
                  onValueChange={([value]) => updateFormData(sectionId, 'endgame_study_time', value)}
                  max={600}
                  min={0}
                  step={15}
                  className="mt-3"
                  data-testid="endgame-study-time-slider"
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="endgame_intuition" className="text-sm font-semibold text-gray-700">Endgame Intuition & Feel</Label>
                  <Textarea
                    id="endgame_intuition"
                    value={sectionData.endgame_intuition}
                    onChange={(e) => updateFormData(sectionId, 'endgame_intuition', e.target.value)}
                    placeholder="How well do you sense the right moves in endgames?"
                    className="mt-2 h-24"
                    data-testid="endgame-intuition-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="practical_application" className="text-sm font-semibold text-gray-700">Practical Application of Endgame Theory</Label>
                  <Textarea
                    id="practical_application"
                    value={sectionData.practical_application}
                    onChange={(e) => updateFormData(sectionId, 'practical_application', e.target.value)}
                    placeholder="How well do you apply endgame theory in games?"
                    className="mt-2 h-24"
                    data-testid="practical-application-textarea"
                  />
                </div>
              </div>
              
              <div className="border rounded-lg p-6 bg-gray-50">
                <h4 className="font-semibold text-gray-800 mb-4">Specific Endgame Performance (1-10 scale)</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {['pawn_endgames', 'rook_endgames', 'bishop_endgames', 'knight_endgames', 'queen_endgames'].map((endgameType) => (
                    <div key={endgameType}>
                      <Label className="text-sm font-semibold text-gray-700 capitalize">
                        {endgameType.replace('_', ' ')}: {sectionData[endgameType]}
                      </Label>
                      <Slider
                        value={[sectionData[endgameType]]}
                        onValueChange={([value]) => updateFormData(sectionId, endgameType, value)}
                        max={10}
                        min={1}
                        step={1}
                        className="mt-2"
                        data-testid={`${endgameType}-slider`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
          
          {sectionId === 'psychology' && (
            <>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Confidence Level (1-10): {sectionData.confidence_level}</Label>
                  <Slider
                    value={[sectionData.confidence_level]}
                    onValueChange={([value]) => updateFormData(sectionId, 'confidence_level', value)}
                    max={10}
                    min={1}
                    step={1}
                    className="mt-3"
                    data-testid="confidence-level-slider"
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Motivation Level (1-10): {sectionData.motivation_level}</Label>
                  <Slider
                    value={[sectionData.motivation_level]}
                    onValueChange={([value]) => updateFormData(sectionId, 'motivation_level', value)}
                    max={10}
                    min={1}
                    step={1}
                    className="mt-3"
                    data-testid="motivation-level-slider"
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Focus Duration (minutes): {sectionData.focus_duration}</Label>
                  <Slider
                    value={[sectionData.focus_duration]}
                    onValueChange={([value]) => updateFormData(sectionId, 'focus_duration', value)}
                    max={180}
                    min={5}
                    step={5}
                    className="mt-3"
                    data-testid="focus-duration-slider"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="anxiety_management" className="text-sm font-semibold text-gray-700">Anxiety Management</Label>
                  <Textarea
                    id="anxiety_management"
                    value={sectionData.anxiety_management}
                    onChange={(e) => updateFormData(sectionId, 'anxiety_management', e.target.value)}
                    placeholder="How do you manage anxiety during games?"
                    className="mt-2 h-24"
                    data-testid="anxiety-management-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="pressure_handling" className="text-sm font-semibold text-gray-700">Pressure Handling</Label>
                  <Textarea
                    id="pressure_handling"
                    value={sectionData.pressure_handling}
                    onChange={(e) => updateFormData(sectionId, 'pressure_handling', e.target.value)}
                    placeholder="How well do you handle pressure situations?"
                    className="mt-2 h-24"
                    data-testid="pressure-handling-textarea"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="tilt_recovery" className="text-sm font-semibold text-gray-700">Tilt Recovery</Label>
                  <Textarea
                    id="tilt_recovery"
                    value={sectionData.tilt_recovery}
                    onChange={(e) => updateFormData(sectionId, 'tilt_recovery', e.target.value)}
                    placeholder="How quickly do you recover from setbacks?"
                    className="mt-2 h-24"
                    data-testid="tilt-recovery-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="competitive_mindset" className="text-sm font-semibold text-gray-700">Competitive Mindset</Label>
                  <Textarea
                    id="competitive_mindset"
                    value={sectionData.competitive_mindset}
                    onChange={(e) => updateFormData(sectionId, 'competitive_mindset', e.target.value)}
                    placeholder="Describe your approach to competition"
                    className="mt-2 h-24"
                    data-testid="competitive-mindset-textarea"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="mental_preparation" className="text-sm font-semibold text-gray-700">Mental Preparation</Label>
                  <Textarea
                    id="mental_preparation"
                    value={sectionData.mental_preparation}
                    onChange={(e) => updateFormData(sectionId, 'mental_preparation', e.target.value)}
                    placeholder="How do you prepare mentally for games?"
                    className="mt-2 h-24"
                    data-testid="mental-preparation-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="self_evaluation_skills" className="text-sm font-semibold text-gray-700">Self-Evaluation Skills</Label>
                  <Textarea
                    id="self_evaluation_skills"
                    value={sectionData.self_evaluation_skills}
                    onChange={(e) => updateFormData(sectionId, 'self_evaluation_skills', e.target.value)}
                    placeholder="How accurately can you assess your own play?"
                    className="mt-2 h-24"
                    data-testid="self-evaluation-skills-textarea"
                  />
                </div>
              </div>
            </>
          )}
          
          {sectionId === 'study_habits' && (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Daily Study Time (minutes): {sectionData.daily_study_time}</Label>
                  <Slider
                    value={[sectionData.daily_study_time]}
                    onValueChange={([value]) => updateFormData(sectionId, 'daily_study_time', value)}
                    max={300}
                    min={0}
                    step={15}
                    className="mt-3"
                    data-testid="daily-study-time-slider"
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Study Consistency (1-10): {sectionData.study_consistency}</Label>
                  <Slider
                    value={[sectionData.study_consistency]}
                    onValueChange={([value]) => updateFormData(sectionId, 'study_consistency', value)}
                    max={10}
                    min={1}
                    step={1}
                    className="mt-3"
                    data-testid="study-consistency-slider"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="preferred_methods" className="text-sm font-semibold text-gray-700">Preferred Study Methods</Label>
                  <Textarea
                    id="preferred_methods"
                    value={sectionData.preferred_methods}
                    onChange={(e) => updateFormData(sectionId, 'preferred_methods', e.target.value)}
                    placeholder="Books, videos, software, puzzles, etc."
                    className="mt-2 h-24"
                    data-testid="preferred-methods-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="analysis_habits" className="text-sm font-semibold text-gray-700">Analysis Habits</Label>
                  <Textarea
                    id="analysis_habits"
                    value={sectionData.analysis_habits}
                    onChange={(e) => updateFormData(sectionId, 'analysis_habits', e.target.value)}
                    placeholder="How do you analyze your games and positions?"
                    className="mt-2 h-24"
                    data-testid="analysis-habits-textarea"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="game_review_frequency" className="text-sm font-semibold text-gray-700">Game Review Frequency</Label>
                <Select
                  value={sectionData.game_review_frequency}
                  onValueChange={(value) => updateFormData(sectionId, 'game_review_frequency', value)}
                >
                  <SelectTrigger className="mt-2" data-testid="game-review-frequency-select">
                    <SelectValue placeholder="How often do you review your games?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="after-every-game">After Every Game</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="rarely">Rarely</SelectItem>
                    <SelectItem value="never">Never</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="coach_interaction" className="text-sm font-semibold text-gray-700">Coach Interaction</Label>
                  <Textarea
                    id="coach_interaction"
                    value={sectionData.coach_interaction}
                    onChange={(e) => updateFormData(sectionId, 'coach_interaction', e.target.value)}
                    placeholder="How do you work with your coach?"
                    className="mt-2 h-24"
                    data-testid="coach-interaction-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="goal_setting" className="text-sm font-semibold text-gray-700">Goal Setting</Label>
                  <Textarea
                    id="goal_setting"
                    value={sectionData.goal_setting}
                    onChange={(e) => updateFormData(sectionId, 'goal_setting', e.target.value)}
                    placeholder="What are your chess goals and how do you track progress?"
                    className="mt-2 h-24"
                    data-testid="goal-setting-textarea"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="study_resources" className="text-sm font-semibold text-gray-700">Study Resources</Label>
                <Textarea
                  id="study_resources"
                  value={sectionData.study_resources}
                  onChange={(e) => updateFormData(sectionId, 'study_resources', e.target.value)}
                  placeholder="List your main chess learning resources"
                  className="mt-2 h-24"
                  data-testid="study-resources-textarea"
                />
              </div>
            </>
          )}
          
          {sectionId === 'general' && (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Physical Stamina (1-10): {sectionData.physical_stamina}</Label>
                  <Slider
                    value={[sectionData.physical_stamina]}
                    onValueChange={([value]) => updateFormData(sectionId, 'physical_stamina', value)}
                    max={10}
                    min={1}
                    step={1}
                    className="mt-3"
                    data-testid="physical-stamina-slider"
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold text-gray-700">Sleep Before Games (hours): {sectionData.sleep_before_games}</Label>
                  <Slider
                    value={[sectionData.sleep_before_games]}
                    onValueChange={([value]) => updateFormData(sectionId, 'sleep_before_games', value)}
                    max={12}
                    min={4}
                    step={0.5}
                    className="mt-3"
                    data-testid="sleep-before-games-slider"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="nutrition_habits" className="text-sm font-semibold text-gray-700">Nutrition Habits</Label>
                  <Textarea
                    id="nutrition_habits"
                    value={sectionData.nutrition_habits}
                    onChange={(e) => updateFormData(sectionId, 'nutrition_habits', e.target.value)}
                    placeholder="Describe your eating habits, especially before/during tournaments"
                    className="mt-2 h-24"
                    data-testid="nutrition-habits-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="exercise_routine" className="text-sm font-semibold text-gray-700">Exercise Routine</Label>
                  <Textarea
                    id="exercise_routine"
                    value={sectionData.exercise_routine}
                    onChange={(e) => updateFormData(sectionId, 'exercise_routine', e.target.value)}
                    placeholder="What physical activities do you do regularly?"
                    className="mt-2 h-24"
                    data-testid="exercise-routine-textarea"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="technology_usage" className="text-sm font-semibold text-gray-700">Technology Usage</Label>
                  <Textarea
                    id="technology_usage"
                    value={sectionData.technology_usage}
                    onChange={(e) => updateFormData(sectionId, 'technology_usage', e.target.value)}
                    placeholder="Chess engines, databases, apps you use for training"
                    className="mt-2 h-24"
                    data-testid="technology-usage-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="tournament_purpose" className="text-sm font-semibold text-gray-700">Tournament Purpose</Label>
                  <Textarea
                    id="tournament_purpose"
                    value={sectionData.tournament_purpose}
                    onChange={(e) => updateFormData(sectionId, 'tournament_purpose', e.target.value)}
                    placeholder="Why do you play tournaments? What are your aims?"
                    className="mt-2 h-24"
                    data-testid="tournament-purpose-textarea"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="additional_notes" className="text-sm font-semibold text-gray-700">Additional Notes & Comments</Label>
                <Textarea
                  id="additional_notes"
                  value={sectionData.additional_notes}
                  onChange={(e) => updateFormData(sectionId, 'additional_notes', e.target.value)}
                  placeholder="Any additional information you'd like to share"
                  className="mt-2 h-32"
                  data-testid="additional-notes-textarea"
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>
    );
  };
  

  if (currentSection === -1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl text-center border-0 shadow-xl backdrop-blur-sm bg-white/80">
          <CardContent className="p-12">
            <User className="w-16 h-16 text-emerald-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Player Assessment</h2>
            <p className="text-lg text-gray-600 mb-8">Let's begin your comprehensive chess assessment. This will help your coach provide personalized training recommendations.</p>
            
            <div className="mb-8">
              <Label htmlFor="player_name" className="text-lg font-semibold text-gray-700 block mb-3">Player Name</Label>
              <Input
                id="player_name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter your full name"
                className="text-lg p-4 text-center"
                data-testid="player-name-input"
              />
            </div>
            
            <Button 
              onClick={() => {
                if (playerName.trim()) {
                  setCurrentSection(0);
                } else {
                  alert('Please enter your name first');
                }
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg font-semibold"
              data-testid="start-assessment-btn"
            >
              Start Assessment
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <User className="w-8 h-8 text-emerald-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Chess Assessment</h1>
                <p className="text-gray-600">Player: <span className="font-semibold text-emerald-600">{playerName}</span></p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Section {currentSection + 1} of {sections.length}</p>
              <div className="text-2xl font-bold text-emerald-600">{Math.round(((currentSection + 1) / sections.length) * 100)}%</div>
            </div>
          </div>
          
          <Progress value={((currentSection + 1) / sections.length) * 100} className="h-3" data-testid="assessment-progress" />
          
          <div className="flex justify-between mt-4 text-sm">
            {sections.map((section, index) => (
              <div key={section.id} className={`flex items-center gap-2 ${
                index === currentSection ? 'text-emerald-600 font-semibold' : 
                index < currentSection ? 'text-emerald-500' : 'text-gray-400'
              }`}>
                {section.icon}
                <span className="hidden md:inline">{section.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Assessment Section */}
        {renderSection()}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            onClick={() => setCurrentSection(currentSection - 1)}
            disabled={currentSection === 0}
            variant="outline"
            className="px-6 py-3"
            data-testid="previous-section-btn"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Previous Section
          </Button>
          
          {currentSection === sections.length - 1 ? (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || !playerName.trim()}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3"
              data-testid="submit-assessment-btn"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Assessment'}
              <CheckCircle className="w-5 h-5 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={() => setCurrentSection(currentSection + 1)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3"
              data-testid="next-section-btn"
            >
              Next Section
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

// Coach Login Component
const CoachLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [isLogging, setIsLogging] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLogging(true);

    try {
      const response = await axios.post(`${API}/coaches/login`, formData);
      localStorage.setItem('coach', JSON.stringify(response.data));
      navigate('/coach-dashboard');
    } catch (error) {
      console.error('Login error:', error);
      alert('❌ Invalid credentials. Please try again.');
    }

    setIsLogging(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-0 shadow-xl backdrop-blur-sm bg-white/90">
        {/* Header */}
        <CardHeader className="text-center bg-gradient-to-r from-slate-700 to-slate-600 text-white rounded-t-lg">
          <div className="flex items-center justify-center gap-3 mb-2">
            <LogIn className="w-8 h-8" />
          </div>
          <CardTitle className="text-2xl">Coach Login</CardTitle>
          <p className="text-slate-200 text-sm">Access your coaching dashboard</p>
        </CardHeader>

        {/* Login Form */}
        <CardContent className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <Label htmlFor="username" className="text-sm font-semibold text-gray-700">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="Enter username"
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-sm font-semibold text-gray-700">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Enter password"
                required
                className="mt-2"
              />
            </div>

            <Button
              type="submit"
              disabled={isLogging}
              className="w-full bg-slate-700 hover:bg-slate-800 text-white py-3 text-lg"
            >
              {isLogging ? 'Logging in...' : 'Login'}
            </Button>

            {/* 🔗 Register Navigation */}
            <div className="text-center mt-4">
              <Button
                type="button"
                variant="link"
                onClick={() => navigate('/register')}
                className="text-slate-600 hover:text-slate-800"
              >
                Need an account? Register
              </Button>
            </div>
          </form>

          {/* Back to Home */}
          <div className="mt-8 pt-6 border-t">
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              className="w-full border-slate-300 text-slate-600 hover:bg-slate-50"
            >
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};



// Coach Dashboard Component
const CoachDashboard = () => {
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState([]);
  const [summaries, setSummaries] = useState([]);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const coach = localStorage.getItem('coach');
    if (!coach) {
      navigate('/coach-login');
      return;
    }
    
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      const [assessmentsRes, summariesRes] = await Promise.all([
        axios.get(`${API}/assessments`),
        axios.get(`${API}/assessments/summary/all`)
      ]);
      
      setAssessments(assessmentsRes.data);
      setSummaries(summariesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('coach');
    navigate('/');
  };

  const getCriticalityColor = (score) => {
    if (score <= 3) return 'text-red-600 bg-red-50 border-red-200';
    if (score <= 5) return 'text-orange-600 bg-orange-50 border-orange-200';
    if (score <= 7) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-green-600 bg-green-50 border-green-200';
  };

  const getScoreColor = (score) => {
    if (score <= 3) return '#ef4444'; // red
    if (score <= 5) return '#f97316'; // orange
    if (score <= 7) return '#eab308'; // yellow
    return '#22c55e'; // green
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-slate-300 border-t-slate-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-slate-600">Loading coach dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-white p-6 shadow-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-full">
              <BarChart3 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Coach Dashboard</h1>
              <p className="text-slate-200">Student Assessment Analytics & Management</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-lg px-4 py-2">
              <Users className="w-4 h-4 mr-2" />
              {summaries.length} Students
            </Badge>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 bg-transparent"
              data-testid="logout-btn"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-white shadow-lg" data-testid="dashboard-tabs">
            <TabsTrigger value="overview" className="text-lg py-3" data-testid="overview-tab">Overview & Analytics</TabsTrigger>
            <TabsTrigger value="details" className="text-lg py-3" data-testid="details-tab">Detailed Assessments</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            {/* Summary Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-50 to-emerald-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-emerald-700 font-semibold">Total Students</p>
                      <p className="text-3xl font-bold text-emerald-800">{summaries.length}</p>
                    </div>
                    <Users className="w-12 h-12 text-emerald-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg bg-gradient-to-br from-red-50 to-red-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-red-700 font-semibold">Critical Areas</p>
                      <p className="text-3xl font-bold text-red-800">
                        {summaries.reduce((sum, s) => sum + s.critical_areas.length, 0)}
                      </p>
                    </div>
                    <AlertTriangle className="w-12 h-12 text-red-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-700 font-semibold">Avg Overall Score</p>
                      <p className="text-3xl font-bold text-blue-800">
                        {summaries.length > 0 
                        ? 
                          (
      (
        summaries.reduce((sum, s) => {
          const score = Number(s.overall_score);
          return sum + (isNaN(score) ? 0 : score);
        }, 0) / summaries.length).toFixed(1)
    )
  : '0.0'
                        }
                      </p>
                    </div>
                    <TrendingUp className="w-12 h-12 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-700 font-semibold">Strengths</p>
                      <p className="text-3xl font-bold text-green-800">
                        {summaries.reduce((sum, s) => sum + s.strengths.length, 0)}
                      </p>
                    </div>
                    <Trophy className="w-12 h-12 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Student List with Analytics */}
            <div className="grid gap-6">
              {summaries.map((summary) => {
                const chartData = Object.entries(summary.section_scores).map(([section, score]) => ({
                  section: section.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
                  score: Math.round(score * 10) / 10
                }));

                return (
                  <Card key={summary.assessment_id} className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
                    <CardContent className="p-8">
                      <div className="grid lg:grid-cols-3 gap-8">
                        {/* Student Info */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-br from-slate-100 to-slate-200 p-3 rounded-full">
                              <User className="w-6 h-6 text-slate-600" />
                            </div>
                            <div>
                              <h3 className="text-2xl font-bold text-gray-800">{summary.player_name}</h3>
                              <p className="text-gray-500">
                                Submitted: {new Date(summary.submission_date).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          
                          {/* Overall Score */}
                          <div className={`p-4 rounded-xl border-2 ${getCriticalityColor(summary.overall_score)}`}>
                            <div className="flex items-center justify-between">
                              <span className="font-semibold">Overall Score</span>
                              <span className="text-2xl font-bold">{summary.overall_score.toFixed(1)}/10</span>
                            </div>
                          </div>
                          
                          {/* Critical Areas */}
                          {summary.critical_areas.length > 0 && (
                            <div className="p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                              <div className="flex items-center gap-2 mb-2">
                                <AlertTriangle className="w-5 h-5 text-red-600" />
                                <span className="font-semibold text-red-800">Needs Immediate Attention</span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {summary.critical_areas.map((area, idx) => (
                                  <Badge key={idx} className="bg-red-100 text-red-800 border border-red-300">
                                    {area}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {/* Strengths */}
                          {summary.strengths.length > 0 && (
                            <div className="p-4 bg-green-50 border-2 border-green-200 rounded-xl">
                              <div className="flex items-center gap-2 mb-2">
                                <Trophy className="w-5 h-5 text-green-600" />
                                <span className="font-semibold text-green-800">Strengths</span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {summary.strengths.map((strength, idx) => (
                                  <Badge key={idx} className="bg-green-100 text-green-800 border border-green-300">
                                    {strength}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                        
                        {/* Bar Chart */}
                        <div className="lg:col-span-2">
                          <h4 className="text-lg font-semibold text-gray-800 mb-4">Section Performance Analysis</h4>
                          <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                                <XAxis 
                                  dataKey="section" 
                                  angle={-45}
                                  textAnchor="end"
                                  height={80}
                                  fontSize={12}
                                />
                                <YAxis 
  domain={[0, 10]} 
  fontSize={12}
  tickFormatter={(value) => {
    const num = Number(value);
    return isNaN(num) ? "0" : num.toFixed(1);
  }}
/>

<Tooltip 
  formatter={(value) => {
    const num = Number(value);
    return [isNaN(num) ? "0.0" : num.toFixed(1), 'Score'];
  }}
  labelFormatter={(label) => `${label} Performance`}
  contentStyle={{ 
    backgroundColor: 'rgba(255,255,255,0.95)', 
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
  }}
/>

                                <Bar 
                                  dataKey="score" 
                                  fill={(entry) => getScoreColor(entry?.score || 5)}
                                  radius={[4, 4, 0, 0]}
                                >
                                  {chartData.map((entry, index) => (
                                    <Bar key={`cell-${index}`} fill={getScoreColor(entry.score)} />
                                  ))}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                      
                      {/* Action Button */}
                      <div className="mt-6 pt-6 border-t">
                        <Button
                          onClick={() => {
                            setSelectedAssessment(assessments.find(a => a.id === summary.assessment_id));
                            setActiveTab('details');
                          }}
                          className="bg-slate-700 hover:bg-slate-800 text-white w-full lg:w-auto"
                          data-testid={`view-details-${summary.player_name.replace(/\s+/g, '-').toLowerCase()}-btn`}
                        >
                          View Full Assessment Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="details">
            {selectedAssessment ? (
              <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
                <CardHeader className="bg-gradient-to-r from-slate-700 to-slate-600 text-white rounded-t-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <User className="w-8 h-8" />
                      <div>
                        <CardTitle className="text-2xl">{selectedAssessment.player_name} - Full Assessment</CardTitle>
                        <p className="text-slate-200">Submitted: {new Date(selectedAssessment.submission_date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <Button
                      onClick={() => setSelectedAssessment(null)}
                      variant="outline"
                      className="border-white/30 text-white hover:bg-white/10 bg-transparent"
                      data-testid="close-assessment-details-btn"
                    >
                      Back to Overview
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {Object.entries({
                      'Opening Phase': selectedAssessment.opening,
                      'Middlegame Phase': selectedAssessment.middlegame,
                      'Endgame Phase': selectedAssessment.endgame,
                      'Psychology & Mindset': selectedAssessment.psychology,
                      'Study Habits': selectedAssessment.study_habits,
                      'General Assessment': selectedAssessment.general
                    }).map(([sectionTitle, sectionData]) => (
                      <div key={sectionTitle} className="border rounded-xl p-6 bg-gray-50/50">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">{sectionTitle}</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                          {Object.entries(sectionData).map(([field, value]) => {
                            const isNumeric = typeof value === 'number';
                            const displayValue = isNumeric ? 
                              (field.includes('time') ? `${value} min${field.includes('week') ? '/week' : ''}` : 
                               field.includes('depth') ? `${value} moves` :
                               field.includes('sleep') ? `${value} hours` :
                               field.includes('duration') ? `${value} minutes` :
                               `${value}/10`) : value;
                            
                            return (
                              <div key={field} className="space-y-2">
                                <Label className="text-sm font-semibold text-gray-700 capitalize">
                                  {field.replace(/_/g, ' ')}
                                </Label>
                                <div className={`p-3 rounded-lg border ${
                                  isNumeric && value <= 3 ? 'bg-red-50 border-red-200 text-red-800' :
                                  isNumeric && value <= 5 ? 'bg-orange-50 border-orange-200 text-orange-800' :
                                  isNumeric && value <= 7 ? 'bg-yellow-50 border-yellow-200 text-yellow-800' :
                                  isNumeric ? 'bg-green-50 border-green-200 text-green-800' :
                                  'bg-white border-gray-200 text-gray-800'
                                }`}>
                                  {displayValue || 'Not provided'}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
                <CardContent className="p-12 text-center">
                  <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-600 mb-2">Select a Student Assessment</h3>
                  <p className="text-gray-500 mb-6">Choose a student from the Overview tab to view their detailed assessment</p>
                  <Button
                    onClick={() => setActiveTab('overview')}
                    className="bg-slate-700 hover:bg-slate-800 text-white"
                    data-testid="go-to-overview-btn"
                  >
                    Go to Overview
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

// Landing Page Component
const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-600 to-teal-600 p-3 rounded-xl">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Chess Mentor Hub
                </h1>
                <p className="text-sm text-gray-600">Advanced Player Assessment & Coaching Platform</p>
              </div>
            </div>
            <Button
              onClick={() => navigate('/coach-login')}
              variant="outline"
              className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
              data-testid="coach-login-nav-btn"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Coach Login
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-emerald-600 to-teal-600 p-4 rounded-full w-24 h-24 mx-auto mb-8 flex items-center justify-center">
            <Brain className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Comprehensive Chess
            <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Player Assessment
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Advanced assessment system that evaluates every aspect of your chess game - from opening preparation 
            to psychological resilience. Get personalized coaching recommendations based on comprehensive analysis.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/assessment')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg font-semibold shadow-xl"
              data-testid="start-assessment-hero-btn"
            >
              <User className="w-5 h-5 mr-2" />
              Start Player Assessment
            </Button>
            <Button
              onClick={() => navigate('/coach-login')}
              variant="outline"
              className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-4 text-lg font-semibold"
              data-testid="coach-dashboard-hero-btn"
            >
              <BarChart3 className="w-5 h-5 mr-2" />
              Coach Dashboard
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Complete Assessment Platform</h2>
            <p className="text-xl text-gray-600">Everything coaches need to analyze and improve their students' chess performance</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="bg-emerald-100 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <Target className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Comprehensive Analysis</h3>
                <p className="text-gray-600">
                  Evaluate all aspects: Opening, Middlegame, Endgame, Psychology, Study Habits, and Physical Preparation
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Visual Progress Tracking</h3>
                <p className="text-gray-600">
                  Advanced charts and analytics with red alerts for areas needing immediate attention
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Focused Coaching</h3>
                <p className="text-gray-600">
                  Personalized training recommendations based on individual assessment results and weaknesses
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Assessment Sections Preview */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Multi-Section Assessment</h2>
            <p className="text-xl text-gray-600">Comprehensive evaluation across all chess domains</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Opening Phase', icon: <Target className="w-6 h-6" />, items: ['Opening Repertoire', 'Preparation Depth', 'Study Resources', 'Weakness Areas'] },
              { title: 'Middlegame Phase', icon: <Brain className="w-6 h-6" />, items: ['Calculation Ability', 'Tactical Vision', 'Strategic Understanding', 'Pattern Recognition'] },
              { title: 'Endgame Phase', icon: <Trophy className="w-6 h-6" />, items: ['Theoretical Knowledge', 'Practical Application', 'Specific Endgame Types', 'Calculation Skills'] },
              { title: 'Psychology & Mindset', icon: <Activity className="w-6 h-6" />, items: ['Confidence Level', 'Pressure Handling', 'Mental Preparation', 'Tilt Recovery'] },
              { title: 'Study Habits', icon: <BookOpen className="w-6 h-6" />, items: ['Daily Study Time', 'Consistency', 'Analysis Methods', 'Goal Setting'] },
              { title: 'General Assessment', icon: <Clock className="w-6 h-6" />, items: ['Physical Stamina', 'Sleep & Nutrition', 'Exercise Routine', 'Tournament Purpose'] }
            ].map((section, index) => (
              <Card key={index} className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-emerald-100 p-2 rounded-lg">
                      {section.icon}
                    </div>
                    <h3 className="font-bold text-gray-800">{section.title}</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-emerald-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Elevate Your Chess Game?</h2>
          <p className="text-xl text-emerald-100 mb-12">
            Start your comprehensive assessment today and get personalized coaching recommendations
            tailored to your unique strengths and areas for improvement.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/assessment')}
              className="bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-4 text-lg font-semibold shadow-xl"
              data-testid="start-assessment-cta-btn"
            >
              <User className="w-5 h-5 mr-2" />
              Begin Assessment
            </Button>
            <Button
              onClick={() => navigate('/coach-login')}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold"
              data-testid="coach-access-cta-btn"
            >
              <LogIn className="w-5 h-5 mr-2" />
              Coach Access
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-emerald-600 to-teal-600 p-3 rounded-xl">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold">Chess Mentor Hub</h3>
          </div>
          
          <p className="text-slate-300 mb-6">
            Empowering chess players and coaches with advanced assessment and analytics tools.
          </p>
          
          <div className="border-t border-slate-700 pt-6">
            <p className="text-slate-400">
              © 2025 Chess Mentor Hub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/assessment" element={<AssessmentForm />} />
        <Route path="/coach-login" element={<CoachLogin />} />
        <Route path="/coach-dashboard" element={<CoachDashboard />} />
        <Route path="/register" element={<RegisterPage />} />  {/* 👈 Add this line */}
        <Route path="/submit" element={<SubmitAssessment />} />
      </Routes>
    </Router>
  );
}

export default App;