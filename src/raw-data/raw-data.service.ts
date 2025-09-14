import { Injectable, Inject } from '@nestjs/common';
import { Model } from 'mongoose';
import { RawData } from './raw-data.interface';

@Injectable()
export class RawDataService {
  constructor(
    @Inject('RAW_DATA_MODEL')
    private rawDataModel: Model<RawData>,
  ) {}

  async insertMany(docs: Partial<RawData>[]) {
    // upsert unik (no duplicate)
    const ops = docs.map((doc) => ({
      updateOne: {
        filter: {
          enodebId: doc.enodebId,
          cellId: doc.cellId,
          resultTime: doc.resultTime,
        },
        update: { $setOnInsert: doc },
        upsert: true,
      },
    }));
    return this.rawDataModel.bulkWrite(ops, { ordered: false });
  }
  async deleteMany(
    enodebId?: string,
    cellId?: string,
    start?: Date,
    end?: Date,
  ) {
    const filter: any = {};
    if (enodebId) filter.enodebId = enodebId;
    if (cellId) filter.cellId = cellId;

    if (start || end) {
      filter.resultTime = {};
      if (start) filter.resultTime.$gte = start;
      if (end) filter.resultTime.$lte = end;
    }

    return this.rawDataModel.deleteMany(filter);
  }

  async getGraph(enodebId?: string, cellId?: string, start?: Date, end?: Date) {
    const query: any = {};

    if (enodebId) query.enodebId = enodebId;
    if (cellId) query.cellId = cellId;
    if (start || end) {
      query.resultTime = {};
      if (start) query.resultTime.$gte = start;
      if (end) query.resultTime.$lte = end;
    }

    const docs = await this.rawDataModel
      .find(query)
      .sort({ resultTime: 1 })
      .exec();

    return docs.map((d) => ({
      resultTime: d.resultTime,
      availability: (d.availDur / 900) * 100,
    }));
  }

  async getDashboardStats() {
    const totalDocs = await this.rawDataModel.countDocuments();

    const dateRange = await this.rawDataModel.aggregate([
      {
        $group: {
          _id: null,
          minDate: { $min: '$resultTime' },
          maxDate: { $max: '$resultTime' },
        },
      },
    ]);

    const uniqueEnodebs = await this.rawDataModel.distinct('enodebId');
    const uniqueCells = await this.rawDataModel.distinct('cellId');

    return {
      totalDocs,
      dateRange: dateRange[0] || { minDate: null, maxDate: null },
      totalEnodebs: uniqueEnodebs.length,
      totalCells: uniqueCells.length,
    };
  }
}
