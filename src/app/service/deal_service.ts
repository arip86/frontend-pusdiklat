import { Inject, inject, Injectable, PLATFORM_ID } from "@angular/core";
import { BaseService } from "./Service";
import { HttpClient } from "@angular/common/http";
import { catchError, Observable } from "rxjs";
import { ApiResponse, Deal } from "../models/Deals";


@Injectable({providedIn: 'root'})
export class DealService extends BaseService{
    constructor(
        http: HttpClient, @Inject(PLATFORM_ID) platformId: Object
    ) {
        super(http, platformId);
    }
    //read semua data 
    getAll(): Observable<ApiResponse<Deal[]>>{
        return this.http.get<ApiResponse<Deal[]>>(
           `${this.apiUrl}/deals`,
           {headers: this.getHeaders()} 
        ).pipe(
            catchError(this.handleError)
        );
    }
       getById(id:number): Observable<ApiResponse<Deal[]>>{
        return this.http.get<ApiResponse<Deal[]>>(
           `${this.apiUrl}/deals/${id}`,
           {headers: this.getHeaders()} 
        ).pipe(
            catchError(this.handleError)
        );
    }
}