import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Chargerstore } from '../../../ChargersStore';
import { Router } from '@angular/router';
import { AppAutofocus } from '../../shared/app-autofocus';

@Component({
  imports: [ReactiveFormsModule,AppAutofocus],
  selector: 'app-form',
  styleUrl: './form.scss',
  templateUrl: './form.html',
})
export class Form {
  chargerForm: FormGroup;
   constructor(
    private fb: FormBuilder,private store: Chargerstore,private router: Router) {
      this.chargerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    city: ['', Validators.required],
    connector: ['', Validators.required],
    power: [null as number | null, [
      Validators.required,
      Validators.min(1),
      Validators.max(350)
    ]],
    available: [true],
    installedOn: ['', Validators.required]
  });
    }

  submitted = false;



  

 

  save(): void {
    this.submitted = true;

    if (this.chargerForm.invalid) {
      this.chargerForm.markAllAsTouched();
      return;
    }

    const value = this.chargerForm.getRawValue();

    this.store.create({
      name: value.name!.trim(),
      city: value.city!,
      connector: value.connector,
      powerKw: value.power!,
      available: value.available!,
      installedOn: value.installedOn!
    });

    this.router.navigate(['/chargers']);
  }

  cancel(): void {
    this.router.navigate(['/chargers']);
  }
}
