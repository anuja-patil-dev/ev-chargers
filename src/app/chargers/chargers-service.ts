import { Injectable, Service } from '@angular/core';
import { Charger } from './charger.model';
import { firstValueFrom, Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({providedIn:'root'})
export class ChargersService {
    constructor(private http:HttpClient){}
    private  api='http://localhost:3000/chargers'
    getAll(): Promise<Charger[]> {
    return firstValueFrom(this.http.get<Charger[]>(this.api));
  }
  getById(id: number): Promise<Charger> {
    return firstValueFrom(this.http.get<Charger>(`${this.api}/${id}`));
  }
  create(Charger: Omit<Charger, 'id'>): Promise<Charger> {
    return firstValueFrom(this.http.post<Charger>(this.api, Charger));
  }
  delete(id: number): Promise<void> {
    return firstValueFrom(this.http.delete<void>(`${this.api}/${id}`));
  }
 search$(term: string, connector: string): Observable<Charger[]> {
  let params = new HttpParams();
  if (term.trim() !== '') {
    params = params.set('name_like', term.trim());
  }
  if (connector.trim() !== '') {
    params = params.set('connector', connector);
  }
  return this.http.get<Charger[]>(this.api, { params });
}
}
