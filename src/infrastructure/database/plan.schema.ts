import { Schema } from "mongoose";
import { Plan } from "../../domain/entities/plan";
import { PRIORITIES } from "../../domain/entities/enums";

const PlanSchema = new Schema<Plan>({
    planTitle: { type: String },
    totalDays: { type: Number, default: 1 },
    estimatedHoursPerDay: { type: Number },
    days: [
        {
            day: { type: Number },
            date: { type: Date },
            totalEstimatedTime: { type: Number },
            tasks: [
                {
                    title: { type: String },
                    estimatedTime: { type: Number },
                    type: { type: String },
                    priority: { type: String, enum: PRIORITIES },
                    isCompleted: { type: Boolean }
                }
            ]
        }
    ]
});