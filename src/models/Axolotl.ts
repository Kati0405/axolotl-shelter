import { Schema, model, models } from 'mongoose';

export enum AxolotlColor {
    LEUCISTIC = 'leucistic',
    ALBINO = 'albino',
    GOLDEN = 'golden',
    MELANOID = 'melanoid',
    WILD = 'wild',
    COPPER = 'copper',
    MOSAIC = 'mosaic',
    CHIMERA = 'chimera',
}

export enum AxolotlStatus {
    AVAILABLE = 'available',
    RESERVED = 'reserved',
    ADOPTED = 'adopted',
}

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
