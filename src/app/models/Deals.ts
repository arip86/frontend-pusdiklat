//penerjemah dari database yang dimiliki
export interface Deal{
   id: number;
   title: string;
   value: number;
   stage: string;
   closed_at?: string;
   created_at?: string;

   //join leads
   lead_id? : number;
   lead_title: string;
   lead_status: string;

    //join dengan customer 
    customer_id?: string;
    customer_name?:  string;
    customer_company?: string;

}
//response dari backend {success, total, data}
export interface ApiResponse<T>{
    success: boolean;
    message: string;
    total?: number;
    data: T;
}