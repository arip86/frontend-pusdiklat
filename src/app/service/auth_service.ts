import { Inject, Injectable, PLATFORM_ID } from "@angular/core";
import { BaseService } from "./Service";
import { tap } from "rxjs/operators";
import { HttpClient } from "@angular/common/http";
import { isPlatformBrowser } from "@angular/common";

@Injectable({providedIn: 'root'})
export class AuthService extends BaseService{

        //kode untuk mengecek user sudah lakukan prosedure dengan benar atau tidak 
        //yakni melakukan login dengan user email dan token 
    constructor(
        http:HttpClient,

        @Inject(PLATFORM_ID) private platform: Object

    ) {
        super(http, platform)// ini adalah teruskan ke BaseService untuk pengecekan token 
    }
    private isBrowser(): boolean{
        return isPlatformBrowser(this.platform);
    }

    login(data:any){
        return this.http.post(`${this.apiUrl}/login`, data).pipe(
            tap((res: any) =>{
                if (res?.token){
                    localStorage.setItem('token', res.token);
                }
            })
        );
    }
    //api register
    register(data:any){
        return this.http.post(`${this.apiUrl}/register`, data);
    }

    private decodeToken(): any | null{
        const token = this.getToken();
        if(!token) return null;
        try{
            const payload = token.split('.')[1];
            const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
            return JSON.parse(json);
        } catch {
            return null;
        }
    }
    //pengecekan role yang sudah login
    getUserRole(): string | null {
        const decode = this.decodeToken();
        return decode?.role ?? null;
    }

    //memastikan dia admin atau bukan 
    isAdmin(): boolean{
        return this.getUserRole() === 'admin';
    }
    
    //localstorage itu adalah penyimpanan sementara didalam komputer 
    // logout(): void{
    //     localStorage.removeItem('token'); 
    // }
    logout(): void{
        if(this.isBrowser()){
            //jika sudah selesai dan logout, hapus dulu prosedure tadi 
            localStorage.removeItem('token');
        }
    }
    // isLoggedIn(): boolean{
    //     return !!localStorage.getItem('token');
    // }
    isLoggedIn(): boolean{
        if(!this.isBrowser())return false;
        return !!localStorage.getItem('token');
    }

    getToken():string | null{
        if(!this.isBrowser()) return null;
        return localStorage.getItem('token');
    }
}