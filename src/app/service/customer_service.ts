import { Inject, inject, Injectable, PLATFORM_ID } from "@angular/core";
import { BaseService } from "./Service";
import { HttpClient } from "@angular/common/http";
import { catchError, Observable } from "rxjs";
import { ApiResponse, Customer } from "../models/Customer";

@Injectable({providedIn: 'root'})
export class CustomerService extends BaseService{

    constructor(
        http: HttpClient, @Inject(PLATFORM_ID) platformId: Object
    ) {
        super(http, platformId);
    }

    //read semua data 
    getAll(): Observable<ApiResponse<Customer[]>>{
        return this.http.get<ApiResponse<Customer[]>>(
           `${this.apiUrl}/customers`,
           {headers: this.getHeaders()} 
        ).pipe(
            catchError(this.handleError)
        );
    }
    //create data
    create(data: Partial<Customer>): Observable<ApiResponse<{id: number}>>{
        return this.http.post<ApiResponse<{id: number}>>(
            `${this.apiUrl}/customers`,
            data, 
            {headers: this.getHeaders()}
        ).pipe(
            catchError(this.handleError)
        );
    }
    //read by id 
    getById(id:number): Observable<ApiResponse<Customer[]>>{
        return this.http.get<ApiResponse<Customer[]>>(
           `${this.apiUrl}/customers/${id}`,
           {headers: this.getHeaders()} 
        ).pipe(
            catchError(this.handleError)
        );
    }
      //update data id 
    update(id:number, data: Partial<Customer>): Observable<ApiResponse<any>>{
        return this.http.put<ApiResponse<any>>(
            `${this.apiUrl}/customers/${id}`,
            data, 
            {headers: this.getHeaders()}
        ).pipe(
            catchError(this.handleError)
        );
    }
    //tombol delete
   delete(id:number): Observable<ApiResponse<any>>{
        return this.http.delete<ApiResponse<any>>(
            `${this.apiUrl}/customers/${id}`,{headers: this.getHeaders()}
        ).pipe(
            catchError(this.handleError)
        );
    }
}