import { injectable, inject } from "inversify";
import { LeadRepository } from "../repositories/lead.repository";
import { RawLeadInput, LeadProfile, InquiryDetails, ProfilingMetrics } from "../interfaces/lead.interface";
import { DataCleaner } from "../utils/dataCleaner";

@injectable()
export class LeadService {
  constructor(
    @inject(LeadRepository) private _leadRepository: LeadRepository
  ) {}

 
  async processAndAnalyzeLeads(): Promise<LeadProfile[]> {
    const rawLeads = await this._leadRepository.readRawSampleLeads();
        const profileMap = new Map<string, LeadProfile>();

    for (const raw of rawLeads) {
      const cleanPhone = DataCleaner.cleanPhone(raw.phone);
      
      if (!cleanPhone) continue;

      const parsedBudget = DataCleaner.parseBudget(raw.budget);

      const inquiry: InquiryDetails = {
        lead_id: raw.lead_id.toString(),
        property_type: raw.property_type,
        budget: parsedBudget,
        location: raw.location.trim(),
        preferred_property_type: raw.preferred_property_type.trim().toLowerCase(),
        contact_date: raw.contact_date
      };

      if (profileMap.has(cleanPhone)) {
        const existingProfile = profileMap.get(cleanPhone)!;        
        existingProfile.inquiries.push(inquiry);

        if (!existingProfile.locations.includes(inquiry.location)) {
          existingProfile.locations.push(inquiry.location);
        }
      } else {
      
        const newProfile: LeadProfile = {
          phone: cleanPhone,
          name: raw.name.trim(),
          email: DataCleaner.isValidEmail(raw.email) ? raw.email.trim() : "",
          locations: [inquiry.location],
          inquiries: [inquiry]
        };
        profileMap.set(cleanPhone, newProfile);
      }
    }

    const compiledProfiles = Array.from(profileMap.values());
    
    await this._leadRepository.saveAllAnalyzed(compiledProfiles);
    return compiledProfiles;
  }

 
  async getLeadByPhone(phone: string): Promise<LeadProfile | null> {
    const cleanPhone = DataCleaner.cleanPhone(phone);
    return this._leadRepository.findByPhone(cleanPhone);
  }


  async calculateMetrics(): Promise<ProfilingMetrics> {
    const profiles = await this._leadRepository.findAllAnalyzed();
    
    const totalLeads = profiles.length;
    const uniqueLocationsSet = new Set<string>();
    
    let totalRentalBudget = 0;
    let rentalInquiryCount = 0;
    let totalSaleBudget = 0;
    let saleInquiryCount = 0;

    const allDates: Date[] = [];

    for (const profile of profiles) {
      for (const inquiry of profile.inquiries) {
        uniqueLocationsSet.add(inquiry.location);
        
        if (inquiry.contact_date) {
          allDates.push(new Date(inquiry.contact_date));
        }

        if (inquiry.property_type === "rental") {
          totalRentalBudget += inquiry.budget;
          rentalInquiryCount++;
        } else if (inquiry.property_type === "sale") {
          totalSaleBudget += inquiry.budget;
          saleInquiryCount++;
        }
      }
    }

    const avgBudgetRental = rentalInquiryCount > 0 ? Math.round(totalRentalBudget / rentalInquiryCount) : 0;
    const avgBudgetSale = saleInquiryCount > 0 ? Math.round(totalSaleBudget / saleInquiryCount) : 0;

    let avgInquiryRatePerDay = 0;
    if (allDates.length > 0) {
      const timestamps = allDates.map(d => d.getTime());
      const minDate = Math.min(...timestamps);
      const maxDate = Math.max(...timestamps);
      
      const totalDaysDifference = Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24)) || 1; 
      
      const totalInquiriesCount = rentalInquiryCount + saleInquiryCount;
      avgInquiryRatePerDay = parseFloat((totalInquiriesCount / totalDaysDifference).toFixed(2));
    }

    return {
      totalLeads,
      uniqueLocationCount: uniqueLocationsSet.size,
      avgBudgetRental,
      avgBudgetSale,
      avgInquiryRatePerDay
    };
  }
}