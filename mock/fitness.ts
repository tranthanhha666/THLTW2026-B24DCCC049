import type { Workout, HealthMetric, Goal, Exercise } from '@/models/fitness';
import dayjs from 'dayjs';

const mockWorkouts: Workout[] = [
  {
    id: '1',
    date: dayjs().subtract(3, 'days').format('YYYY-MM-DD'),
    type: 'Cardio',
    duration: 30,
    caloriesBurned: 300,
    notes: 'Morning run',
    status: 'Completed',
  },
  {
    id: '2',
    date: dayjs().subtract(2, 'days').format('YYYY-MM-DD'),
    type: 'Strength',
    duration: 45,
    caloriesBurned: 250,
    notes: 'Upper body workout',
    status: 'Completed',
  },
  {
    id: '3',
    date: dayjs().subtract(1, 'days').format('YYYY-MM-DD'),
    type: 'Yoga',
    duration: 60,
    caloriesBurned: 150,
    notes: 'Evening yoga session',
    status: 'Completed',
  },
  {
    id: '4',
    date: dayjs().format('YYYY-MM-DD'),
    type: 'HIIT',
    duration: 25,
    caloriesBurned: 350,
    notes: 'Quick HIIT session',
    status: 'Completed',
  },
];

const mockHealthMetrics: HealthMetric[] = [
  {
    id: '1',
    date: dayjs().subtract(10, 'days').format('YYYY-MM-DD'),
    weight: 75,
    height: 175,
    restingHeartRate: 65,
    sleepHours: 8,
  },
  {
    id: '2',
    date: dayjs().subtract(5, 'days').format('YYYY-MM-DD'),
    weight: 74,
    height: 175,
    restingHeartRate: 64,
    sleepHours: 7.5,
  },
  {
    id: '3',
    date: dayjs().format('YYYY-MM-DD'),
    weight: 73,
    height: 175,
    restingHeartRate: 62,
    sleepHours: 8,
  },
];

const mockGoals: Goal[] = [
  {
    id: '1',
    name: 'Lose 5kg',
    type: 'WeightLoss',
    targetValue: 70,
    currentValue: 73,
    unit: 'kg',
    deadline: dayjs().add(3, 'months').format('YYYY-MM-DD'),
    status: 'InProgress',
  },
  {
    id: '2',
    name: 'Build Muscle',
    type: 'MuscleGain',
    targetValue: 15,
    currentValue: 12,
    unit: 'kg',
    deadline: dayjs().add(6, 'months').format('YYYY-MM-DD'),
    status: 'InProgress',
  },
  {
    id: '3',
    name: 'Run 5K in 25 minutes',
    type: 'Endurance',
    targetValue: 25,
    currentValue: 28,
    unit: 'min',
    deadline: dayjs().add(2, 'months').format('YYYY-MM-DD'),
    status: 'InProgress',
  },
];

const mockExercises: Exercise[] = [
  {
    id: '1',
    name: 'Push-ups',
    muscleGroups: ['Chest', 'Arms', 'Shoulders'],
    difficulty: 'Medium',
    description: 'Classic bodyweight exercise',
    instructions: 'Start in plank position, lower your body until your chest nearly touches the floor, then push back up.',
    caloriesPerHour: 300,
  },
  {
    id: '2',
    name: 'Squats',
    muscleGroups: ['Legs', 'Core'],
    difficulty: 'Easy',
    description: 'Leg strengthening exercise',
    instructions: 'Stand with feet shoulder-width apart, lower your body by bending knees, then stand back up.',
    caloriesPerHour: 400,
  },
  {
    id: '3',
    name: 'Plank',
    muscleGroups: ['Core', 'Shoulders'],
    difficulty: 'Easy',
    description: 'Core stabilization exercise',
    instructions: 'Hold a push-up position while keeping your body in a straight line.',
    caloriesPerHour: 200,
  },
  {
    id: '4',
    name: 'Deadlift',
    muscleGroups: ['Back', 'Legs', 'Core'],
    difficulty: 'Hard',
    description: 'Full body strength exercise',
    instructions: 'Start with feet hip-width apart, lift barbell from ground to hip height using leg and back muscles.',
    caloriesPerHour: 500,
  },
  {
    id: '5',
    name: 'Running',
    muscleGroups: ['Full Body'],
    difficulty: 'Medium',
    description: 'Cardio exercise',
    instructions: 'Run at a steady pace for a specified duration.',
    caloriesPerHour: 600,
  },
  {
    id: '6',
    name: 'Yoga Downward Dog',
    muscleGroups: ['Back', 'Shoulders', 'Core'],
    difficulty: 'Easy',
    description: 'Yoga stretching exercise',
    instructions: 'Form an inverted V shape with your body, with hands and feet on the ground.',
    caloriesPerHour: 120,
  },
];

export default {
  // Workouts
  'GET /api/fitness/workouts': (req: any, res: any) => {
    res.status(200).json({ data: mockWorkouts });
  },
  'POST /api/fitness/workouts': (req: any, res: any) => {
    const newWorkout: Workout = { id: `${Date.now()}`, ...req.body };
    mockWorkouts.push(newWorkout);
    res.status(201).json({ data: newWorkout });
  },
  'PUT /api/fitness/workouts/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = mockWorkouts.findIndex((w) => w.id === id);
    if (index !== -1) {
      mockWorkouts[index] = { ...mockWorkouts[index], ...req.body };
      res.status(200).json({ data: mockWorkouts[index] });
    } else {
      res.status(404).json({ error: 'Workout not found' });
    }
  },
  'DELETE /api/fitness/workouts/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = mockWorkouts.findIndex((w) => w.id === id);
    if (index !== -1) {
      mockWorkouts.splice(index, 1);
      res.status(204).json({});
    } else {
      res.status(404).json({ error: 'Workout not found' });
    }
  },
  'GET /api/fitness/health-metrics': (req: any, res: any) => {
    const metricsWithBMI = mockHealthMetrics.map((metric) => ({
      ...metric,
      bmi: Number((metric.weight / Math.pow(metric.height / 100, 2)).toFixed(1)),
    }));
    res.status(200).json({ data: metricsWithBMI });
  },
  'POST /api/fitness/health-metrics': (req: any, res: any) => {
    const { weight, height } = req.body;
    const newMetric: HealthMetric = {
      id: `${Date.now()}`,
      ...req.body,
      bmi: Number((weight / Math.pow(height / 100, 2)).toFixed(1)),
    };
    mockHealthMetrics.push(newMetric);
    res.status(201).json({ data: newMetric });
  },
  'PUT /api/fitness/health-metrics/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = mockHealthMetrics.findIndex((m) => m.id === id);
    if (index !== -1) {
      const updated = { ...mockHealthMetrics[index], ...req.body };
      if (updated.weight && updated.height) {
        updated.bmi = Number((updated.weight / Math.pow(updated.height / 100, 2)).toFixed(1));
      }
      mockHealthMetrics[index] = updated;
      res.status(200).json({ data: updated });
    } else {
      res.status(404).json({ error: 'Health metric not found' });
    }
  },
  'DELETE /api/fitness/health-metrics/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = mockHealthMetrics.findIndex((m) => m.id === id);
    if (index !== -1) {
      mockHealthMetrics.splice(index, 1);
      res.status(204).json({});
    } else {
      res.status(404).json({ error: 'Health metric not found' });
    }
  },
  'GET /api/fitness/goals': (req: any, res: any) => {
    res.status(200).json({ data: mockGoals });
  },
  'POST /api/fitness/goals': (req: any, res: any) => {
    const newGoal: Goal = { id: `${Date.now()}`, ...req.body };
    mockGoals.push(newGoal);
    res.status(201).json({ data: newGoal });
  },
  'PUT /api/fitness/goals/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = mockGoals.findIndex((g) => g.id === id);
    if (index !== -1) {
      mockGoals[index] = { ...mockGoals[index], ...req.body };
      res.status(200).json({ data: mockGoals[index] });
    } else {
      res.status(404).json({ error: 'Goal not found' });
    }
  },
  'DELETE /api/fitness/goals/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = mockGoals.findIndex((g) => g.id === id);
    if (index !== -1) {
      mockGoals.splice(index, 1);
      res.status(204).json({});
    } else {
      res.status(404).json({ error: 'Goal not found' });
    }
  },
  'GET /api/fitness/exercises': (req: any, res: any) => {
    res.status(200).json({ data: mockExercises });
  },
  'GET /api/fitness/exercises/:id': (req: any, res: any) => {
    const { id } = req.params;
    const exercise = mockExercises.find((e) => e.id === id);
    if (exercise) {
      res.status(200).json({ data: exercise });
    } else {
      res.status(404).json({ error: 'Exercise not found' });
    }
  },
  'POST /api/fitness/exercises': (req: any, res: any) => {
    const newExercise: Exercise = { id: `${Date.now()}`, ...req.body };
    mockExercises.push(newExercise);
    res.status(201).json({ data: newExercise });
  },
  'PUT /api/fitness/exercises/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = mockExercises.findIndex((e) => e.id === id);
    if (index !== -1) {
      mockExercises[index] = { ...mockExercises[index], ...req.body };
      res.status(200).json({ data: mockExercises[index] });
    } else {
      res.status(404).json({ error: 'Exercise not found' });
    }
  },
  'DELETE /api/fitness/exercises/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = mockExercises.findIndex((e) => e.id === id);
    if (index !== -1) {
      mockExercises.splice(index, 1);
      res.status(204).json({});
    } else {
      res.status(404).json({ error: 'Exercise not found' });
    }
  },
  'GET /api/fitness/dashboard/stats': (_req: any, res: any) => {
    const stats = {
      totalWorkoutsThisMonth: mockWorkouts.length,
      totalCaloriesBurned: mockWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0),
      consecutiveDaysStreak: 4,
      goalCompletionPercentage: 65,
    };
    res.status(200).json({ data: stats });
  },
  'GET /api/fitness/dashboard/workouts-by-week': (_req: any, res: any) => {
    const workoutsByWeek = [
      { week: 'Week 1', workouts: 3 },
      { week: 'Week 2', workouts: 4 },
      { week: 'Week 3', workouts: 5 },
      { week: 'Week 4', workouts: 2 },
    ];
    res.status(200).json({ data: workoutsByWeek });
  },
  'GET /api/fitness/dashboard/weight-trend': (_req: any, res: any) => {
    const weightTrend = mockHealthMetrics.map((m) => ({
      date: m.date,
      weight: m.weight,
    }));
    res.status(200).json({ data: weightTrend });
  },
  'GET /api/fitness/dashboard/recent-workouts': (req: any, res: any) => {
    const limit = req.query.limit || 5;
    res.status(200).json({ data: mockWorkouts.slice(0, limit) });
  },
};
