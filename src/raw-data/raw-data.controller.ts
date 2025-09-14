import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  Get,
  Query,
  BadRequestException,
  Delete,
  Res,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import * as multer from 'multer';
import * as csv from 'csvtojson';
import { RawDataService } from './raw-data.service';
import { parseObjectName, validateCsv } from '../utils/helper';

@Controller('raw')
export class RawDataController {
  constructor(private readonly rawDataService: RawDataService) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('files', { storage: multer.memoryStorage() }),
  )
  async uploadCsv(
    @UploadedFile() file: Express.Multer.File,
    @Res() res: Response,
  ) {
    try {
      if (!file) throw new BadRequestException('CSV file required');

      const rows = await csv().fromString(file.buffer.toString('utf8'));

      const error = validateCsv(rows);
      if (error) throw new BadRequestException(error);

      const docs = rows
        .map((row: any) => {
          const resultTime = row['Result Time']
            ? new Date(row['Result Time'])
            : undefined;
          const { enodebId, cellId } = parseObjectName(
            row['Object Name'] || '',
          );
          const availDur = parseInt(row?.L?.Cell?.Avail?.Dur || '0', 10);
          return { resultTime, enodebId, cellId, availDur };
        })
        .filter((d) => d.resultTime && d.enodebId && d.cellId);

      const result = await this.rawDataService.insertMany(docs);

      return res.status(HttpStatus.CREATED).json({
        statusCode: HttpStatus.CREATED,
        message: 'CSV uploaded and data inserted successfully',
        data: result,
      });
    } catch (error) {
      console.error(error);
      throw new HttpException(
        {
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'Failed to upload CSV',
          error: error.message || 'Internal Server Error',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('graph')
  async getGraph(
    @Res() res: Response,
    @Query('enodebId') enodebId?: string,
    @Query('cellId') cellId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    try {
      let start = startDate ? new Date(startDate) : undefined;
      let end = endDate ? new Date(endDate) : undefined;

      if (!start && !end) {
        end = new Date();
        start = new Date();
        start.setDate(end.getDate() - 7);
      }

      const data = await this.rawDataService.getGraph(
        enodebId,
        cellId,
        start,
        end,
      );

      const response = {
        total: data.length,
        data,
      };

      return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        message: 'Graph data fetched successfully',
        response,
      });
    } catch (error) {
      console.error(error);
      throw new HttpException(
        {
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'Failed to fetch graph data',
          error: error.message || 'Internal Server Error',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('dashboard')
  async getDashboard(@Res() res: Response) {
    try {
      const data = await this.rawDataService.getDashboardStats();

      return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        message: 'Dashboard statistics fetched successfully',
        data,
      });
    } catch (error) {
      console.error(error);
      throw new HttpException(
        {
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'Failed to fetch dashboard statistics',
          error: error.message || 'Internal Server Error',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Delete('delete')
  async delete(
    @Res() res: Response,
    @Query('enodebId') enodebId?: string,
    @Query('cellId') cellId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    try {
      const start = startDate ? new Date(startDate) : undefined;
      const end = endDate ? new Date(endDate) : undefined;

      const result = await this.rawDataService.deleteMany(
        enodebId,
        cellId,
        start,
        end,
      );

      return res.status(HttpStatus.OK).json({
        statusCode: HttpStatus.OK,
        message: 'Raw data deleted successfully',
        data: {
          deletedCount: result.deletedCount,
          filter: { enodebId, cellId, startDate, endDate },
        },
      });
    } catch (error) {
      console.error(error);
      throw new HttpException(
        {
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'Failed to delete raw data',
          error: error.message || 'Internal Server Error',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
