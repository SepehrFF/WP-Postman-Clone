export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface KeyValuePair {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
}

export interface ApiResponse {
  status: number;
  statusText: string;
  data: string;
  time?: number;
}

export interface RequestTab {
  id: string;
  title: string;
  method: HttpMethod;
  url: string;
  queryParams: KeyValuePair[];
  headers: KeyValuePair[];
  body: string;
  response: ApiResponse | null;
}

export interface Collection {
  id: string;
  name: string;
  requests: RequestTab[];
}