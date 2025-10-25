import type { AssessmentRequest } from "@shared/schema";

export interface SupplementRecommendation {
  id: string;
  name: string;
  category: string;
  dosage: string;
  timing: string;
  benefit: string;
  priority: number;
  reasoning: string;
}

export interface RecommendationPlan {
  supplements: SupplementRecommendation[];
  totalSupplements: number;
  reasoning: string;
}

export class SupplementRulesEngine {
  generateRecommendations(assessment: AssessmentRequest): RecommendationPlan {
    const supplements: SupplementRecommendation[] = [];
    const reasoningParts: string[] = [];

    const isProteinNeeded = this.shouldRecommendProtein(assessment);
    if (isProteinNeeded.recommended) {
      supplements.push({
        id: 'protein',
        name: this.getProteinType(assessment),
        category: 'protein',
        dosage: '25-30g per serving',
        timing: 'Post-workout & Morning',
        benefit: isProteinNeeded.reasoning,
        priority: 1,
        reasoning: isProteinNeeded.reasoning,
      });
      reasoningParts.push(isProteinNeeded.reasoning);
    }

    const isCreatineNeeded = this.shouldRecommendCreatine(assessment);
    if (isCreatineNeeded.recommended) {
      supplements.push({
        id: 'creatine',
        name: 'Creatine Monohydrate',
        category: 'performance',
        dosage: '5g daily',
        timing: 'Anytime (consistent daily use)',
        benefit: isCreatineNeeded.reasoning,
        priority: 2,
        reasoning: isCreatineNeeded.reasoning,
      });
      reasoningParts.push(isCreatineNeeded.reasoning);
    }

    const isPreWorkoutNeeded = this.shouldRecommendPreWorkout(assessment);
    if (isPreWorkoutNeeded.recommended) {
      supplements.push({
        id: 'preworkout',
        name: this.getPreWorkoutType(assessment),
        category: 'energy',
        dosage: '1 serving (20-30 minutes before training)',
        timing: 'Pre-workout',
        benefit: isPreWorkoutNeeded.reasoning,
        priority: 3,
        reasoning: isPreWorkoutNeeded.reasoning,
      });
      reasoningParts.push(isPreWorkoutNeeded.reasoning);
    }

    const isOmega3Needed = this.shouldRecommendOmega3(assessment);
    if (isOmega3Needed.recommended) {
      supplements.push({
        id: 'omega3',
        name: 'Omega-3 Fish Oil',
        category: 'health',
        dosage: '2-3g EPA+DHA daily',
        timing: 'With meals',
        benefit: isOmega3Needed.reasoning,
        priority: 4,
        reasoning: isOmega3Needed.reasoning,
      });
      reasoningParts.push(isOmega3Needed.reasoning);
    }

    const isVitaminDNeeded = this.shouldRecommendVitaminD(assessment);
    if (isVitaminDNeeded.recommended) {
      supplements.push({
        id: 'vitamind',
        name: 'Vitamin D3',
        category: 'health',
        dosage: '4000-5000 IU daily',
        timing: 'Morning with breakfast',
        benefit: isVitaminDNeeded.reasoning,
        priority: 5,
        reasoning: isVitaminDNeeded.reasoning,
      });
      reasoningParts.push(isVitaminDNeeded.reasoning);
    }

    const isMagnesiumNeeded = this.shouldRecommendMagnesium(assessment);
    if (isMagnesiumNeeded.recommended) {
      supplements.push({
        id: 'magnesium',
        name: 'Magnesium Glycinate',
        category: 'recovery',
        dosage: '400mg',
        timing: 'Evening, 30-60 minutes before bed',
        benefit: isMagnesiumNeeded.reasoning,
        priority: 6,
        reasoning: isMagnesiumNeeded.reasoning,
      });
      reasoningParts.push(isMagnesiumNeeded.reasoning);
    }

    const isBCAAsNeeded = this.shouldRecommendBCAAs(assessment);
    if (isBCAAsNeeded.recommended) {
      supplements.push({
        id: 'bcaa',
        name: 'BCAAs (Branched-Chain Amino Acids)',
        category: 'recovery',
        dosage: '5-10g',
        timing: 'Intra-workout or between meals',
        benefit: isBCAAsNeeded.reasoning,
        priority: 7,
        reasoning: isBCAAsNeeded.reasoning,
      });
      reasoningParts.push(isBCAAsNeeded.reasoning);
    }

    supplements.sort((a, b) => a.priority - b.priority);

    const budgetLimit = this.getBudgetLimit(assessment.budget);
    const filteredSupplements = supplements.slice(0, budgetLimit);

    return {
      supplements: filteredSupplements,
      totalSupplements: filteredSupplements.length,
      reasoning: `Based on your ${assessment.goal} goal with ${assessment.trainingDays} training days per week, ${assessment.sleepHours} hours of sleep, and ${assessment.dietPreference} diet, we've selected these ${filteredSupplements.length} key supplements. ${reasoningParts.join(' ')}`,
    };
  }

  private shouldRecommendProtein(assessment: AssessmentRequest): { recommended: boolean; reasoning: string } {
    const highIntensityGoals = ['muscle-gain', 'performance', 'endurance'];
    const isVegetarianOrVegan = ['vegetarian', 'vegan'].includes(assessment.dietPreference);
    const trainsRegularly = assessment.trainingDays >= 3;

    if (highIntensityGoals.includes(assessment.goal) || trainsRegularly || isVegetarianOrVegan) {
      return {
        recommended: true,
        reasoning: `Protein supplementation supports muscle recovery and growth${isVegetarianOrVegan ? ', especially important for plant-based diets' : ''}. With ${assessment.trainingDays} training days, adequate protein intake is crucial for ${assessment.goal.replace('-', ' ')}.`,
      };
    }

    return { recommended: false, reasoning: '' };
  }

  private getProteinType(assessment: AssessmentRequest): string {
    if (assessment.dietPreference === 'vegan') return 'Vegan Protein Blend (Pea + Rice)';
    if (assessment.dietPreference === 'vegetarian') return 'Whey Protein Isolate';
    return 'Whey Protein Isolate';
  }

  private shouldRecommendCreatine(assessment: AssessmentRequest): { recommended: boolean; reasoning: string } {
    const strengthGoals = ['muscle-gain', 'performance'];
    const trainsIntensely = assessment.trainingDays >= 4;

    if (strengthGoals.includes(assessment.goal) || trainsIntensely) {
      return {
        recommended: true,
        reasoning: 'Creatine monohydrate enhances strength, power output, and muscle mass. It is one of the most researched and effective supplements for your training goals.',
      };
    }

    return { recommended: false, reasoning: '' };
  }

  private shouldRecommendPreWorkout(assessment: AssessmentRequest): { recommended: boolean; reasoning: string } {
    const needsEnergy = assessment.sleepHours < 7;
    const highCaffeineTolerance = assessment.caffeineTolerance === 'high';
    const performanceGoal = ['performance', 'endurance', 'muscle-gain'].includes(assessment.goal);
    const trainsIntensely = assessment.trainingDays >= 4;

    if ((needsEnergy || highCaffeineTolerance) && performanceGoal && trainsIntensely) {
      return {
        recommended: true,
        reasoning: 'Pre-workout supplementation can enhance energy, focus, and training performance, especially beneficial given your training frequency and goals.',
      };
    }

    return { recommended: false, reasoning: '' };
  }

  private getPreWorkoutType(assessment: AssessmentRequest): string {
    if (assessment.caffeineTolerance === 'low') return 'Stimulant-Free Pre-Workout';
    if (assessment.caffeineTolerance === 'medium') return 'Moderate Caffeine Pre-Workout (150mg)';
    return 'High-Performance Pre-Workout (200-300mg caffeine)';
  }

  private shouldRecommendOmega3(assessment: AssessmentRequest): { recommended: boolean; reasoning: string } {
    const isNotFishEater = ['vegetarian', 'vegan'].includes(assessment.dietPreference);
    const needsRecovery = assessment.trainingDays >= 4;

    if (isNotFishEater || needsRecovery || assessment.goal !== 'fat-loss') {
      return {
        recommended: true,
        reasoning: 'Omega-3 fatty acids support cardiovascular health, reduce inflammation, and aid recovery. Essential for overall wellness and training adaptation.',
      };
    }

    return { recommended: false, reasoning: '' };
  }

  private shouldRecommendVitaminD(assessment: AssessmentRequest): { recommended: boolean; reasoning: string } {
    return {
      recommended: true,
      reasoning: 'Vitamin D3 supports immune function, bone health, and muscle recovery. Critical for overall health and performance, especially for those with limited sun exposure.',
    };
  }

  private shouldRecommendMagnesium(assessment: AssessmentRequest): { recommended: boolean; reasoning: string } {
    const poorSleep = assessment.sleepHours < 7;
    const highTrainingLoad = assessment.trainingDays >= 4;

    if (poorSleep || highTrainingLoad) {
      return {
        recommended: true,
        reasoning: `With ${assessment.sleepHours} hours of sleep and ${assessment.trainingDays} training days, magnesium promotes better sleep quality, muscle relaxation, and recovery.`,
      };
    }

    return { recommended: false, reasoning: '' };
  }

  private shouldRecommendBCAAs(assessment: AssessmentRequest): { recommended: boolean; reasoning: string } {
    const isVegan = assessment.dietPreference === 'vegan';
    const highVolume = assessment.trainingDays >= 5;
    const enduranceGoal = assessment.goal === 'endurance';

    if (isVegan || highVolume || enduranceGoal) {
      return {
        recommended: true,
        reasoning: 'BCAAs support muscle protein synthesis, reduce muscle breakdown during training, and aid recovery between sessions.',
      };
    }

    return { recommended: false, reasoning: '' };
  }

  private getBudgetLimit(budget: string): number {
    switch (budget) {
      case 'budget':
        return 3;
      case 'moderate':
        return 5;
      case 'premium':
        return 7;
      default:
        return 4;
    }
  }
}

export const rulesEngine = new SupplementRulesEngine();
