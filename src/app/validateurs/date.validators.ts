import { AbstractControl, ValidationErrors } from '@angular/forms';

export function dateFuture(control: AbstractControl): ValidationErrors | null {
  const date = new Date(control.value);

  return date.getTime() > Date.now()
    ? null
    : { dateNonValide: true };
}