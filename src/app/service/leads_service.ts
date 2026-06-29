import { Inject, inject, Injectable, PLATFORM_ID } from "@angular/core";
import { BaseService } from "./Service";
import { HttpClient } from "@angular/common/http";
import { catchError, Observable } from "rxjs";
import { ApiResponse, Lead } from "../models/Leads";

@Injectable({providedIn: 'root'})
export class LeadService extends BaseService{

    constructor(
        http: HttpClient, @Inject(PLATFORM_ID) platformId: Object
    ) {
        super(http, platformId);
    }

    //read semua data 
    getAll(): Observable<ApiResponse<Lead[]>>{
        return this.http.get<ApiResponse<Lead[]>>(
           `${this.apiUrl}/leads`,
           {headers: this.getHeaders()} 
        ).pipe(
            catchError(this.handleError)
        );
    }
    getById(id:number): Observable<ApiResponse<Lead>>{
        return this.http.get<ApiResponse<Lead>>(
            `${this.apiUrl}/leads/${id}`,
              {headers: this.getHeaders()} 
        ).pipe(
            catchError(this.handleError)
        );
    }
    update(id: number, data: Partial<Lead>): Observable<ApiResponse<any>> {
    return this.http.put<ApiResponse<any>>(
        `${this.apiUrl}/leads/${id}`,
        data,                            
        { headers: this.getHeaders() }  
    ).pipe(
        catchError(this.handleError)
    );
}

}