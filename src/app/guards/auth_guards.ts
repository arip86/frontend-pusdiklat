import { inject, PLATFORM_ID } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../service/auth_service";
import { isPlatformBrowser } from "@angular/common";

export const authGuard: CanActivateFn = () => {
    const platformId = inject(PLATFORM_ID); //inject huruf kecil 
    const router = inject(Router);
    const auth = inject(AuthService);

    if(!isPlatformBrowser(platformId)) return true;

    if(auth.isLoggedIn()) return true;

    //kedua kondisi diatas sudah sesuai maka arahkan ke halaman login kembali
    return router.createUrlTree(['/login']);
}