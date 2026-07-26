export interface Trip {

  id: string;

  name: string;

  country: string;

  city: string;

  startDate: string;

  endDate: string;

  defaultCurrency: CurrencyType;

  members: string[];

  exchangeRate: ExchangeRate;

  days: Day[];

  createdAt: string;

  updatedAt: string;

}

export interface Day {

  id: string;

  day: number;

  date: string;

  title: string;

  notes: string;

  steps: number;

  places: Place[];

  expenses: Expense[];

  photos: Photo[];

}
export interface Place {

  id: string;

  name: string;

  address: string;

  latitude?: number;

  longitude?: number;

  arrivalTime?: string;

  departureTime?: string;

  note: string;

}

export interface Expense {

  id: string;

  title: string;

  category: ExpenseCategory;

  amount: number;

  currency: CurrencyType;

  amountTWD: number;

  payer: string;

  splitType: SplitType;

  participants: string[];

  splitAmounts?: Record<string, number>;

  note: string;

  createdAt: string;

}

export interface Photo {

  id: string;

  url: string;

  caption: string;

  createdAt: string;

}
export type CurrencyType =

  | "TWD"

  | "CNY"

  | "JPY"

  | "USD"

  | "EUR"

  | "HKD"

  | "KRW";

export type ExpenseCategory =

  | "餐飲"

  | "住宿"

  | "交通"

  | "門票"

  | "咖啡"

  | "伴手禮"

  | "購物"

  | "娛樂"

  | "其他";

export type SplitType =

  | "自己支付"

  | "平均分帳"

  | "自訂金額"

  | "百分比分帳";

export interface ExchangeRate {

  base: CurrencyType;

  rates: Record<CurrencyType, number>;

  updatedAt: string;

}
