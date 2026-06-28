import { Priority } from "../../domain/entities/enums";

export interface TaskResponse {
    title: string,
    estimatedTime: number,
    type: string,
    priority: Priority,
    isCompleted: boolean
}

export interface DayResponse {
    day: number;
    date: string;
    totalEstimatedTime: number;
    tasks: TaskResponse[];
}

export interface PlanResponse {
    planTitle: string,
    totalDays: number,
    estimatedHoursPerDay: number,
    days: DayResponse[]
}