import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {WizardService} from '../services/wizard.service';

export const step2Guard: CanActivateFn = (route, state) => {
  const wizardService = inject(WizardService);
  const router = inject(Router);
  return wizardService.personalDataValid() ? true : router.createUrlTree(['/step-1']);
};
