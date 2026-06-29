import { Inject, Injectable, PLATFORM_ID } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { isPlatformBrowser } from "@angular/common";
import { Observable, throwError } from "rxjs";

@Injectable({providedIn: 'root'})

export class BaseService{

    protected apiUrl = 'http://localhost:3000'; //sesuaikan dengan api backend
    constructor (
        protected http: HttpClient,
        @Inject(PLATFORM_ID) private platformId: Object
    ) {}

    protected getHeaders(): HttpHeaders{
        let headers = new HttpHeaders({
            'Content-type' : 'application/json'
        });
        if (isPlatformBrowser(this.platformId)){
            const token = localStorage.getItem('token');
            if(token){
                headers = headers.set('Authorization', `Bearer ${token}`); //typo
            }
        }
        return headers;
    }
    //digunakan untuk handling error 
    protected handleError(error: any): Observable<never>{
        console.log('API Error:', error);
        return throwError(()=> error);
    }
    // private customers: Customer[] = [
    //     {id: 1, name: 'Budi Santoso', email: 'budi@gmail.com', phone: '0808080', company: 'PT ABC',
    //         status: 'Active', create_by: 1, created_at: "12-01-2024"
    //     },
    //     {id: 2, name: 'Santoso', email: 'budi@gmail.com', phone: '08080800', company: 'PT ABC',
    //         status: 'Active', create_by: 1, created_at: "12-01-2024"
    //     },

    // ];
    // getCustomers(): Customer[]{
    //     return this.customers;
    // }

}