import {CanActivateFn, Router} from '@angular/router';
import {WizardService} from '../services/wizard.service';
import {inject} from '@angular/core';

export const summaryGuard: CanActivateFn = (route, state) => {
  const wizardService = inject(WizardService);
  const router = inject(Router);
  return (wizardService.addressDataValid() && wizardService.personalDataValid())
    ? true
    : router.createUrlTree([wizardService.personalDataValid() ? '/step-2' : '/step-1']);
};
