import { injectable } from "inversify";
import fs from "fs/promises";
import path from "path";
import { RawLeadInput, LeadProfile } from "../interfaces/lead.interface";

@injectable()
export class LeadRepository {
    private rawDataPath = path.join(__dirname, "../data/sample_lead_data.json");
    private analyzedDataPath = path.join(__dirname, "../data/analyzed_leads.json");


    async readRawSampleLeads(): Promise<RawLeadInput[]> {
        try {
            const data = await fs.readFile(this.rawDataPath, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            console.error("Error reading raw sample lead data file:", error);
            return [];
        }
    }


    async findAllAnalyzed(): Promise<LeadProfile[]> {
        try {
            const data = await fs.readFile(this.analyzedDataPath, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async saveAllAnalyzed(leads: LeadProfile[]): Promise<void> {
        
        await fs.mkdir(path.dirname(this.analyzedDataPath), { recursive: true });
        await fs.writeFile(this.analyzedDataPath, JSON.stringify(leads, null, 2), "utf-8");
    }

   
    async findByPhone(cleanPhone: string): Promise<LeadProfile | null> {
        const leads = await this.findAllAnalyzed();
        return leads.find(lead => lead.phone === cleanPhone) || null;
    }
}