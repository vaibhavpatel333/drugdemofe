import type { Drug, DrugTableRow, TableConfig, DrugApiResponse, DrugApiWrapper, FetchDrugsResponse } from '../types/drug';

const API_BASE_URL = import.meta.env.DEV 
  ? '/api/medicines' 
  : 'https://pd5b99ol42.execute-api.ap-south-1.amazonaws.com/dev/medicines';


export const formatLaunchDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(navigator.language || 'en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
};

const mapApiResponseToDrug = (apiDrug: DrugApiResponse): Drug => {
  return {
    id: apiDrug.id,
    code: apiDrug.code,
    genericName: apiDrug.generic_name,
    company: apiDrug.company,
    brandName: apiDrug.brand_name,
    launchDate: apiDrug.launch_date,
  };
};

export const transformDrugToTableRow = (drug: Drug, index?: number): DrugTableRow => {
  return {
    id: drug.id ?? (index !== undefined ? index + 1 : 0),
    code: drug.code,
    name: drug.genericName,
    company: drug.company,
    launchDate: formatLaunchDate(drug.launchDate),
  };
};


export const fetchDrugs = async (
  limit?: number, 
  page?: number, 
  id?: number,
  company?: string
): Promise<FetchDrugsResponse> => {
  const params = new URLSearchParams();
  if (limit) params.append('limit', limit.toString());
  if (page) params.append('page', page.toString());
  if (id) params.append('id', id.toString());
  if (company) params.append('company', company);
  
  const url = params.toString() 
    ? `${API_BASE_URL}?${params.toString()}`
    : API_BASE_URL;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch drugs: ${response.status} ${response.statusText}`);
  }
  
  const result: DrugApiWrapper = await response.json();
  
  if (!result.success) {
    throw new Error('API returned unsuccessful response');
  }
  
  const drugs = result.data.map((apiDrug: DrugApiResponse) => mapApiResponseToDrug(apiDrug));
  
  return {
    drugs,
    total: result.total,
  };
};


export const fetchAllCompanies = async (): Promise<string[]> => {
  const url = `${API_BASE_URL}?fetchAll=true`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch companies: ${response.status} ${response.statusText}`);
  }
  
  const result: DrugApiWrapper = await response.json();
  
  if (!result.success) {
    throw new Error('API returned unsuccessful response');
  }
  
  const companiesSet = new Set<string>();
  result.data.forEach((apiDrug: DrugApiResponse) => {
    if (apiDrug.company) {
      companiesSet.add(apiDrug.company);
    }
  });
  
  return Array.from(companiesSet).sort();
};

export const fetchTableConfig =  (): TableConfig => {
  return {
    columns: [
      { id: 'id', label: 'Id', field: 'id' },
      { id: 'code', label: 'Code', field: 'code' },
      { id: 'name', label: 'Name', field: 'name' },
      { id: 'company', label: 'Company', field: 'company' },
      { id: 'launchDate', label: 'Launch Date', field: 'launchDate' },
    ],
  };
};


