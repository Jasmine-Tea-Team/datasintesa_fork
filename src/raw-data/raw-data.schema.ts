import * as mongoose from 'mongoose';

export const RawDataSchema = new mongoose.Schema({
  resultTime: { type: Date, required: true },
  enodebId: { type: String, required: true },
  cellId: { type: String, required: true },
  availDur: { type: Number, required: true },
});

RawDataSchema.index({ enodebId: 1, cellId: 1, resultTime: 1 }, { unique: true });
