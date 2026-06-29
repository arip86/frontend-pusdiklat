import { Observable } from "rxjs";
import { BaseService } from "./Service";
import { catchError } from "rxjs/operators";
import { Injectable } from "@angular/core";
//service untuk mengambil dashboard
@Injectable({providedIn: 'root'})
export class DashboardService extends BaseService{
    getSummary():Observable<any> {
        return this.http.get(`${this.apiUrl}/dashboard`,
        {headers: this.getHeaders()}
        ).pipe(catchError(this.handleError))
    }
}