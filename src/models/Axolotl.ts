import { Schema, model, models } from 'mongoose';
export { AxolotlColor, AxolotlStatus } from '@/types/axolotl';
import { AxolotlColor, AxolotlStatus } from '@/types/axolotl';

const AxolotlSchema = new Schema(
    {
        img: { type: String, required: true },
        name: { type: String, required: true },
        age: { type: Number, },
        mood: { type: String },
        color: {
            type: String,
            enum: Object.values(AxolotlColor),
            default: AxolotlColor.LEUCISTIC,
        },
        favoriteSnack: { type: String },
        regenSkill: { type: String },
        description: { type: String },
        status: {
            type: String,
            enum: Object.values(AxolotlStatus),
            default: AxolotlStatus.AVAILABLE,
        },
    },
    { timestamps: true }
);

export const Axolotl =
    models.Axolotl || model('Axolotl', AxolotlSchema);
