export type Connector = 'CCS2' | 'Type 2' | 'Bharat AC'; 

  

export interface Charger { 

  id: number; 

  name: string; 

  city: string; 

  connector: Connector; 

  powerKw: number; 

  available: boolean; 

  installedOn: string;          // "yyyy-MM-dd" 

} 