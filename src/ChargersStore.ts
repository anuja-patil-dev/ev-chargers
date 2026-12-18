import { computed, effect, Injectable, signal } from "@angular/core";
import { rxResource } from "@angular/core/rxjs-interop";
import { from } from "rxjs";
import { ChargersService } from "./app/chargers/chargers-service";
import { Charger } from "./app/chargers/charger.model";

@Injectable({providedIn:'root'})
 export class Chargerstore{
    constructor(private chargersService:ChargersService){}
    private chargerResource=rxResource({
        stream:()=> from(this.chargersService.getAll()),
        defaultValue:[] as Charger[]
    })
    readonly chargers=this.chargerResource.value.asReadonly()
    readonly loading=this.chargerResource.isLoading
    count=computed(()=>this.chargers().length)
    availableCount=computed(()=>this.chargers().filter(v=>v.available).length)
    byId(id:number){
    return this.chargers().find(c=>c.id === id)
    }
    async create(data: Omit<Charger, 'id'>): Promise<void> {
    const createdCharger = await this.chargersService.create(data);

    this.chargerResource.update(chargers => [
        ...chargers,
        createdCharger
    ]);
}

async remove(id:number):Promise<void>{
    await this.chargersService.delete(id)
    this.chargerResource.update(charger =>charger.filter(c=>c.id !== id))
}
readonly preferredConnector =signal(localStorage.getItem('preferredConnector') ?? 'all')

setPreferredConnector(connector:string):void
{
    this.preferredConnector.set(connector)
} 
private savePreference=effect(()=>
localStorage.setItem(
    'preferredConnector',
    this.preferredConnector()
))
}
