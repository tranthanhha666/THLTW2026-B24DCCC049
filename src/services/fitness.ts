import { request } from 'umi';
import type {
  Workout,
  HealthMetric,
  Goal,
  Exercise,
  DashboardStats,
  WorkoutByWeekData,
  WeightTrendData,
} from '@/models/fitness';

export async function queryWorkouts(params?: any) {
  return request('/api/fitness/workouts', {
    method: 'GET',
    params,
  });
}

export async function createWorkout(data: Omit<Workout, 'id' | 'createdAt' | 'updatedAt'>) {
  return request('/api/fitness/workouts', {
    method: 'POST',
    data,
  });
}

export async function updateWorkout(id: string, data: Partial<Workout>) {
  return request(`/api/fitness/workouts/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteWorkout(id: string) {
  return request(`/api/fitness/workouts/${id}`, {
    method: 'DELETE',
  });
}

export async function queryHealthMetrics(params?: any) {
  return request('/api/fitness/health-metrics', {
    method: 'GET',
    params,
  });
}

export async function createHealthMetric(data: Omit<HealthMetric, 'id' | 'createdAt' | 'updatedAt'>) {
  return request('/api/fitness/health-metrics', {
    method: 'POST',
    data,
  });
}

export async function updateHealthMetric(id: string, data: Partial<HealthMetric>) {
  return request(`/api/fitness/health-metrics/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteHealthMetric(id: string) {
  return request(`/api/fitness/health-metrics/${id}`, {
    method: 'DELETE',
  });
}

export async function queryGoals(params?: any) {
  return request('/api/fitness/goals', {
    method: 'GET',
    params,
  });
}

export async function createGoal(data: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) {
  return request('/api/fitness/goals', {
    method: 'POST',
    data,
  });
}

export async function updateGoal(id: string, data: Partial<Goal>) {
  return request(`/api/fitness/goals/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteGoal(id: string) {
  return request(`/api/fitness/goals/${id}`, {
    method: 'DELETE',
  });
}

export async function queryExercises(params?: any) {
  return request('/api/fitness/exercises', {
    method: 'GET',
    params,
  });
}

export async function getExerciseDetail(id: string) {
  return request(`/api/fitness/exercises/${id}`, {
    method: 'GET',
  });
}

export async function createExercise(data: Omit<Exercise, 'id' | 'createdAt' | 'updatedAt'>) {
  return request('/api/fitness/exercises', {
    method: 'POST',
    data,
  });
}

export async function updateExercise(id: string, data: Partial<Exercise>) {
  return request(`/api/fitness/exercises/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteExercise(id: string) {
  return request(`/api/fitness/exercises/${id}`, {
    method: 'DELETE',
  });
}

export async function getDashboardStats(): Promise<DashboardStats> {
  return request('/api/fitness/dashboard/stats', {
    method: 'GET',
  });
}

export async function getWorkoutsByWeek(): Promise<WorkoutByWeekData[]> {
  return request('/api/fitness/dashboard/workouts-by-week', {
    method: 'GET',
  });
}

export async function getWeightTrend(): Promise<WeightTrendData[]> {
  return request('/api/fitness/dashboard/weight-trend', {
    method: 'GET',
  });
}

export async function getRecentWorkouts(limit?: number): Promise<Workout[]> {
  return request('/api/fitness/dashboard/recent-workouts', {
    method: 'GET',
    params: { limit: limit || 5 },
  });
}
