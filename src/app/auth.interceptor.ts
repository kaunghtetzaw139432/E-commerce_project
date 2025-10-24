import { HTTP_INTERCEPTORS, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Observable } from "rxjs";

export class AuthInterceptor implements HttpInterceptor {
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
      if(req.url.includes('/login') || req.url.includes('/register')){
        return next.handle(req)
      }

      let token=localStorage.getItem('token');
      let auths=req;
      if(token){
        auths=req.clone({
            setHeaders:{
                Authorization:`Bearer ${token}`
            }
        });
      }
      return next.handle(auths);
    }
   
    
}

export const authInterceptorProvider={
    provide:HTTP_INTERCEPTORS,
    useClass:AuthInterceptor,
    multi:true
}