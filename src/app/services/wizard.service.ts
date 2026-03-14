import {computed, Injectable, signal} from '@angular/core';
import {PersonalDataModel} from '../models/personal-data.model';
import {AddressDataModel} from '../models/address-data.model';

@Injectable({
  providedIn: 'root',
})
export class WizardService {
  personalData = signal<PersonalDataModel | null>(null);
  addressData  = signal<AddressDataModel | null>(null);

  // if form is not valid but has values, they should get saved even if navigated back to step 1
  // in this case, addressData is set to null if it was valid and filled before
  // however addressDraft is still saved
  addressDraft  = signal<Partial<AddressDataModel> | null>(null);

  personalDataValid = computed(() => this.personalData() !== null);
  addressDataValid = computed(() => this.addressData() !== null);

  reset(): void {
    this.personalData.set(null);
    this.addressData.set(null);
    this.addressDraft.set(null);
  }
}
