export type ProviderStatus = { provider: string; configured: boolean; mode: 'live'|'sandbox'|'not_configured'; message: string };
export type Hotel = { id:string; name:string; location:string; price:number; currency:string; rating?:number; url?:string; provider:string; live:boolean; priceLabel:string };
export type Flight = { id:string; airline:string; from:string; to:string; departure:string; arrival:string; price:number; currency:string; provider:string; live:boolean; priceLabel:string };
export type TeeTime = { id:string; course:string; date:string; time:string; price?:number; currency?:string; provider:string; live:boolean; status:'available'|'not_configured' };
const moneyNumber=(v:any)=>Number(v??0);
export function providerStatus():ProviderStatus[]{
 const duffel=!!process.env.DUFFEL_ACCESS_TOKEN;
 const booking=!!process.env.BOOKING_API_TOKEN&&!!process.env.BOOKING_AFFILIATE_ID;
 const golf=!!process.env.GOLF_PROVIDER_API_KEY&&!!process.env.GOLF_PROVIDER_BASE;
 return [
  {provider:'Duffel Flights',configured:duffel,mode:duffel?'live':'not_configured',message:duffel?'Live flight shopping enabled.':'Add DUFFEL_ACCESS_TOKEN to enable live fares.'},
  {provider:'Booking.com Demand API',configured:booking,mode:booking?(process.env.BOOKING_API_BASE||'').includes('sandbox')?'sandbox':'live':'not_configured',message:booking?'Live accommodation search enabled.':'Add Booking.com Managed Affiliate credentials to enable live hotel pricing.'},
  {provider:'Tee-time partner',configured:golf,mode:golf?'live':'not_configured',message:golf?'Approved tee-time provider configured.':'GolfNow/approved partner access is required for live tee times.'}
 ];
}
export async function searchFlights(input:{from:string;to:string;date:string;returnDate:string;passengers:number}):Promise<Flight[]>{
 const token=process.env.DUFFEL_ACCESS_TOKEN;if(!token)return [];
 const res=await fetch('https://api.duffel.com/air/offer_requests',{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json','Duffel-Version':'v2'},body:JSON.stringify({data:{slices:[{origin:input.from.toUpperCase(),destination:input.to.toUpperCase(),departure_date:input.date},{origin:input.to.toUpperCase(),destination:input.from.toUpperCase(),departure_date:input.returnDate}],passengers:Array.from({length:input.passengers},()=>({type:'adult'})),cabin_class:'economy'}})});
 if(!res.ok)throw new Error(`Duffel flight search failed (${res.status}).`);const json=await res.json();
 return (json.data?.offers??[]).slice(0,12).map((o:any)=>({id:o.id,airline:o.owner?.name||'Airline',from:o.slices?.[0]?.segments?.[0]?.origin?.iata_code||input.from,to:o.slices?.[0]?.segments?.at(-1)?.destination?.iata_code||input.to,departure:o.slices?.[0]?.segments?.[0]?.departing_at||'',arrival:o.slices?.[0]?.segments?.at(-1)?.arriving_at||'',price:moneyNumber(o.total_amount),currency:o.total_currency||'USD',provider:'Duffel',live:true,priceLabel:'Live fare'}));
}
export async function searchHotels(input:{cityId:number;checkin:string;checkout:string;guests:number;rooms?:number}):Promise<Hotel[]>{
 const token=process.env.BOOKING_API_TOKEN,affiliate=process.env.BOOKING_AFFILIATE_ID;if(!token||!affiliate||!input.cityId)return [];
 const base=process.env.BOOKING_API_BASE||'https://demandapi.booking.com/3.2';
 const res=await fetch(`${base}/accommodations/search`,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json','X-Affiliate-Id':affiliate},body:JSON.stringify({booker:{country:'us',platform:'desktop'},checkin:input.checkin,checkout:input.checkout,city:input.cityId,currency:'USD',extras:['extra_charges','products'],guests:{number_of_adults:input.guests,number_of_rooms:input.rooms??1}})});
 if(!res.ok)throw new Error(`Booking.com hotel search failed (${res.status}).`);const json=await res.json();
 return (json.data??[]).slice(0,12).map((x:any)=>({id:String(x.id),name:x.name||`Hotel ${x.id}`,location:'Gulf Shores / Orange Beach',price:moneyNumber(x.price?.total??x.price?.display?.total??x.price?.book),currency:x.currency?.booker||x.currency?.accommodation||'USD',rating:Number(x.review_score)||undefined,url:x.url,provider:'Booking.com',live:true,priceLabel:'Live rate'}));
}
export async function searchTeeTimes(_input:{date:string;golfers:number;destination:string}):Promise<TeeTime[]>{
 if(!process.env.GOLF_PROVIDER_API_KEY||!process.env.GOLF_PROVIDER_BASE)return [];
 throw new Error('The tee-time partner is configured, but its approved partner request mapping still needs to be added. No tee-time price is fabricated.');
}
