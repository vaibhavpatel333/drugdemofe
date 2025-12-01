export interface DrugApiResponse {
  id: number;
  code: string;
  generic_name: string;
  company: string;
  brand_name: string;
  launch_date: string;
}

export interface DrugApiWrapper {
  success: boolean;
  data: DrugApiResponse[];
  total: number;
  page: number;
  limit: number;
}

export interface Drug {
  id?: number;
  code: string;
  genericName: string;
  company: string;
  brandName: string;
  launchDate: string;
}

export interface DrugTableRow {
  id: number;
  code: string;
  name: string;
  company: string;
  launchDate: string;
}

export interface TableColumn {
  id: string;
  label: string;
  field: keyof DrugTableRow;
}

export interface TableConfig {
  columns: TableColumn[];
}

export interface FetchDrugsResponse {
  drugs: Drug[];
  total: number;
}

