/** ISO country code, matches `Country.code`. */
export type CountryCode = string;

export type Country = {
  code: CountryCode;
  name: string;
};

/** Single line item of GHG emissions (t CO₂e). */
export type GhgEmission = {
  yearMonth: string;
  source: string;
  emissions: number;
};

export type Company = {
  id: string;
  name: string;
  country: CountryCode;
  emissions: GhgEmission[];
};

export type Post = {
  id: string;
  title: string;
  /** Company.id */
  resourceUid: string;
  /** Month key, e.g. "2024-02" */
  dateTime: string;
  content: string;
};
