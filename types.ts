export enum Page {
  Landing,
  SearchResults,
  HospitalProfile,
  ReviewFlow,
  AdminDashboard,
  About,
  HowItWorks,
  Contact,
}

export type NavigateFunction = (page: Page, hospital?: Hospital) => void;

export interface Hospital {
  id: number;
  name: string;
  address: string;
  area: string;
  overallScore: number;
  reviewCount: number;
  contact: {
    phone: string;
    website: string;
  };
  scoreBreakdown: {
    doctorCommunication: number;
    cleanliness: number;
    waitTime: number;
    affordability: number;
  };
}

export interface PatientReview {
  id: number;
  hospitalId: number;
  hospitalName: string;
  rating: number;
  comment: string;
  date: string;
  patientInfo: {
    ageRange: string;
    sex: 'Male' | 'Female';
  };
  // New detailed survey fields (optional to keep backward compatibility with mock data)
  detailedSurvey?: {
    admissionContext?: {
      isEmergency: boolean;
      hasSurgery: boolean;
      icuStay: boolean;
      paymentMethod: string;
    };
    pxScores?: Record<string, number>; // PX1-PX9
    safety?: {
      incidents: string[];
      staffResponse: string;
      feelingSafeScore: number;
    };
    timeliness?: {
      edWait: string;
      surgeryWait: string;
      testResultsWait: string;
      painReliefWait: string;
    };
    outcomes?: {
      readmission: boolean;
      newHealthProblem: boolean;
      perceivedNegligence: boolean;
    };
    nps?: number; // 0-10
  };
}