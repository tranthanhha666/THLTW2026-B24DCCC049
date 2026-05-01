export type WorkoutType = 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
export type WorkoutStatus = 'Completed' | 'Missed';

export interface Workout {
  id: string;
  date: string;
  type: WorkoutType;
  duration: number;
  caloriesBurned: number;
  notes?: string;
  status: WorkoutStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface HealthMetric {
  id: string;
  date: string;
  weight: number;
  height: number;
  bmi?: number;
  restingHeartRate: number;
  sleepHours: number;
  createdAt?: string;
  updatedAt?: string;
}

export type BMICategory = 'Underweight' | 'Normal' | 'Overweight' | 'Obese';

export interface BMIClassification {
  category: BMICategory;
  minValue: number;
  maxValue?: number;
  color: string;
}

export type GoalType = 'WeightLoss' | 'MuscleGain' | 'Endurance' | 'Other';
export type GoalStatus = 'InProgress' | 'Achieved' | 'Cancelled';

export interface Goal {
  id: string;
  name: string;
  type: GoalType;
  targetValue: number;
  currentValue: number;
  unit?: string;
  deadline: string;
  status: GoalStatus;
  createdAt?: string;
  updatedAt?: string;
}

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';
export type MuscleGroup = 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';

export interface Exercise {
  id: string;
  name: string;
  muscleGroups: MuscleGroup[];
  difficulty: DifficultyLevel;
  description: string;
  instructions?: string;
  caloriesPerHour: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface DashboardStats {
  totalWorkoutsThisMonth: number;
  totalCaloriesBurned: number;
  consecutiveDaysStreak: number;
  goalCompletionPercentage: number;
}

export interface WorkoutByWeekData {
  week: string;
  workouts: number;
}

export interface WeightTrendData {
  date: string;
  weight: number;
}
