import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Target, Activity, Moon, Utensils, Coffee } from "lucide-react";

export interface AssessmentData {
  goal: string;
  trainingDays: number;
  sleepHours: number;
  dietPreference: string;
  caffeineTolerance: string;
  budget: string;
  experience: string;
}

interface AssessmentFormProps {
  onSubmit: (data: AssessmentData) => void;
}

export default function AssessmentForm({ onSubmit }: AssessmentFormProps) {
  const [formData, setFormData] = useState<AssessmentData>({
    goal: "",
    trainingDays: 3,
    sleepHours: 7,
    dietPreference: "",
    caffeineTolerance: "",
    budget: "",
    experience: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Assessment submitted:', formData);
    onSubmit(formData);
  };

  return (
    <section className="py-16 md:py-24" id="assessment">
      <div className="container px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-form-title">
              Tell Us About Your Goals
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-form-subtitle">
              Answer a few quick questions to get your personalized supplement plan
            </p>
          </div>

          <Card className="p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="goal" className="text-sm font-medium uppercase tracking-wide flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Primary Fitness Goal
                </Label>
                <Select
                  value={formData.goal}
                  onValueChange={(value) => setFormData({ ...formData, goal: value })}
                  required
                >
                  <SelectTrigger id="goal" className="h-12" data-testid="select-goal">
                    <SelectValue placeholder="Select your goal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                    <SelectItem value="fat-loss">Fat Loss</SelectItem>
                    <SelectItem value="performance">Athletic Performance</SelectItem>
                    <SelectItem value="general-health">General Health & Wellness</SelectItem>
                    <SelectItem value="endurance">Endurance Training</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="trainingDays" className="text-sm font-medium uppercase tracking-wide flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  Training Days Per Week
                </Label>
                <Input
                  id="trainingDays"
                  type="number"
                  min="0"
                  max="7"
                  value={formData.trainingDays}
                  onChange={(e) => setFormData({ ...formData, trainingDays: parseInt(e.target.value) || 0 })}
                  className="h-12"
                  required
                  data-testid="input-training-days"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sleepHours" className="text-sm font-medium uppercase tracking-wide flex items-center gap-2">
                  <Moon className="h-4 w-4" />
                  Average Sleep Hours
                </Label>
                <Input
                  id="sleepHours"
                  type="number"
                  min="3"
                  max="12"
                  step="0.5"
                  value={formData.sleepHours}
                  onChange={(e) => setFormData({ ...formData, sleepHours: parseFloat(e.target.value) || 0 })}
                  className="h-12"
                  required
                  data-testid="input-sleep-hours"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dietPreference" className="text-sm font-medium uppercase tracking-wide flex items-center gap-2">
                  <Utensils className="h-4 w-4" />
                  Diet Preference
                </Label>
                <Select
                  value={formData.dietPreference}
                  onValueChange={(value) => setFormData({ ...formData, dietPreference: value })}
                  required
                >
                  <SelectTrigger id="dietPreference" className="h-12" data-testid="select-diet">
                    <SelectValue placeholder="Select your diet" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="omnivore">Omnivore</SelectItem>
                    <SelectItem value="vegetarian">Vegetarian</SelectItem>
                    <SelectItem value="vegan">Vegan</SelectItem>
                    <SelectItem value="keto">Keto</SelectItem>
                    <SelectItem value="paleo">Paleo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium uppercase tracking-wide flex items-center gap-2">
                  <Coffee className="h-4 w-4" />
                  Caffeine Tolerance
                </Label>
                <RadioGroup
                  value={formData.caffeineTolerance}
                  onValueChange={(value) => setFormData({ ...formData, caffeineTolerance: value })}
                  required
                >
                  <div className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="low" id="caffeine-low" data-testid="radio-caffeine-low" />
                      <Label htmlFor="caffeine-low" className="font-normal cursor-pointer">Low</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="medium" id="caffeine-medium" data-testid="radio-caffeine-medium" />
                      <Label htmlFor="caffeine-medium" className="font-normal cursor-pointer">Medium</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="high" id="caffeine-high" data-testid="radio-caffeine-high" />
                      <Label htmlFor="caffeine-high" className="font-normal cursor-pointer">High</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget" className="text-sm font-medium uppercase tracking-wide">
                  Monthly Supplement Budget
                </Label>
                <Select
                  value={formData.budget}
                  onValueChange={(value) => setFormData({ ...formData, budget: value })}
                  required
                >
                  <SelectTrigger id="budget" className="h-12" data-testid="select-budget">
                    <SelectValue placeholder="Select your budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="budget">Budget ($20-40/month)</SelectItem>
                    <SelectItem value="moderate">Moderate ($40-80/month)</SelectItem>
                    <SelectItem value="premium">Premium ($80+/month)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience" className="text-sm font-medium uppercase tracking-wide">
                  Supplement Experience
                </Label>
                <Select
                  value={formData.experience}
                  onValueChange={(value) => setFormData({ ...formData, experience: value })}
                  required
                >
                  <SelectTrigger id="experience" className="h-12" data-testid="select-experience">
                    <SelectValue placeholder="Select your experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner (Never taken supplements)</SelectItem>
                    <SelectItem value="intermediate">Intermediate (Some experience)</SelectItem>
                    <SelectItem value="advanced">Advanced (Regular user)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-base font-semibold"
                data-testid="button-submit-assessment"
              >
                Get My Personalized Plan
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
