import { Document } from 'mongoose';

export interface RawData extends Document {
  readonly resultTime: Date;
  readonly enodebId: string;
  readonly cellId: string;
  readonly availDur: number;
}
