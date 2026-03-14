import {computed, Injectable, signal} from '@angular/core';
import {PersonalDataModel} from '../models/personal-data.model';
import {AddressDataModel} from '../models/address-data.model';

@Injectable({
  providedIn: 'root',
})
export class WizardService {
  personalData = signal<PersonalDataModel | null>(null);
  addressData  = signal<AddressDataModel | null>(null);

  personalDataValid = computed(() => this.personalData() !== null);
  addressDataValid = computed(() => this.addressData() !== null);

  reset(): void {
    this.personalData.set(null);
    this.addressData.set(null);
  }
}
