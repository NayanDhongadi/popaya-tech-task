import { controller, httpGet, httpPost } from "inversify-express-utils";
import { Request, Response } from "express";
import { inject } from "inversify";
import { LeadService } from "../services/lead.service";

@controller("/api/leads")
export class LeadController {
  constructor(
    @inject(LeadService) private _leadService: LeadService
  ) {}

  
  @httpPost("/analyze")
  async analyzeLeads(req: Request, res: Response) {
    try {
      const processedProfiles = await this._leadService.processAndAnalyzeLeads();
      return res.status(201).json({
        success: true,
        message: "Data ingestion and deduplication completed successfully.",
        count: processedProfiles.length,
        data: processedProfiles
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: "Internal server error during data profiling execution.",
        error: error.message
      });
    }
  }

 
  @httpGet("/metrics")
  async getMetrics(req: Request, res: Response) {
    try {
      const metrics = await this._leadService.calculateMetrics();
      return res.status(200).json({
        success: true,
        metrics
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: "Failed to compile analytical dashboard metrics.",
        error: error.message
      });
    }
  }


  @httpGet("/phone/:phone")
  async getLeadByPhone(req: Request, res: Response) {
    try {
      const { phone } = req.params;
      const lead = await this._leadService.getLeadByPhone(phone);

      if (!lead) {
        return res.status(404).json({
          success: false,
          message: `Lead profile matching search identifier '${phone}' could not be located.`
        });
      }

      return res.status(200).json({
        success: true,
        data: lead
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: "Error encountered while parsing lead record lookup requests.",
        error: error.message
      });
    }
  }
}