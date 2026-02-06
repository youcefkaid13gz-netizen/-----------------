export type UserRole = 'admin' | 'distributor';

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Beneficiary {
  id: string;
  name: string;
  address: string;
  familySize: number;
  qrCodeValue: string;
  createdAt: Date;
  lastMealDate?: Date;
}

export interface Distribution {
  id: string;
  beneficiaryId: string;
  timestamp: Date;
  mealsDistributed: number;
  mealName: string;
  distributorId: string;
  date: string; // YYYY-MM-DD
}

export interface DailyMeal {
  id: string; // Should be the date YYYY-MM-DD
  name: string;
  ingredients: string[];
  createdAt: Date;
}
