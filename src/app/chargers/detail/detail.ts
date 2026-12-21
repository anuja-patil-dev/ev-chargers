import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Chargerstore } from '../../../ChargersStore';
import { Charger } from '../charger.model';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AppAvailableBadge } from '../../shared/app-available-badge';
import { ChargersService } from '../chargers-service';

@Component({
  imports: [DatePipe, AppAvailableBadge, RouterLink],
  selector: 'app-detail',
  styleUrl: './detail.scss',
  templateUrl: './detail.html',
})
export class Detail implements OnInit {
  constructor(private store:Chargerstore,private router:Router,private cdr:ChangeDetectorRef,private route:ActivatedRoute,private service:ChargersService){
  }
  charger?:Charger;
  notfound:boolean=false
  loading:boolean=false
  id!:number
  error:string=''
  async ngOnInit(): Promise<void> {
     this.id = Number(this.route.snapshot.paramMap.get('id'));
      if (!Number.isInteger(this.id)) {
      this.notfound = true;
      return;
    }
    this.loading = true;
    this.notfound = false;
   
                             
    try {
      this.charger =  this.store.byId(this.id);
      if(!this.charger)
      {
    this.charger = await this.service.getById(this.id);
      this.cdr.markForCheck()
      }
     
       this.notfound = !this.charger;
    } catch {
      this.loading=false
      this.error='server error'
    }
    finally{
      this.loading=false
      this.cdr.markForCheck()
    }
  

 }
  deleteCharger(): void {
    if (!this.charger) return;
    const confirmed = confirm(
      `Delete ${this.charger.name}?`
    );
    if (!confirmed) return;
    this.store.remove(this.id);
    this.router.navigate(['/chargers']);
  }

}
