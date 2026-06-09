export interface RawLeadInput {
  lead_id: number | string;
  name: string;
  phone: string;
  email: string;
  property_type: 'rental' | 'sale';
  budget: number | string;
  location: string;
  preferred_property_type: string;
  contact_date: string;
  inquiry_notes?: string;
}

export interface InquiryDetails {
  lead_id: string;
  property_type: 'rental' | 'sale';
  budget: number;
  location: string;
  preferred_property_type: string;
  contact_date: string;
  inquiry_notes?: string;
}

export interface LeadProfile {
  phone: string; 
  name: string;
  email: string;
  locations: string[];
  inquiries: InquiryDetails[];
}

export interface ProfilingMetrics {
  totalLeads: number;
  uniqueLocationCount: number;
  avgBudgetRental: number;
  avgBudgetSale: number;
  avgInquiryRatePerDay: number;
}