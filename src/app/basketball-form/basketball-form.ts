import { Component, effect, inject, input } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import {Basketball} from '../services/basketball';
import { Router } from '@angular/router';

function notInFuture(control: AbstractControl): ValidationErrors | null {
  const year = control.value;
  const thisYear = new Date().getFullYear();
  if (year > thisYear) {
    return {futureYear: true}
  }
  return null;
}

function nameNotCity(group: AbstractControl): ValidationErrors | null {
  const name =group.get('teamName')?.value;
  const city = group.get('city')?.value;
  if (name && city && name === city) {
    return { sameAsCity: true};
  }
  return null;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-basketball-form',
  styleUrl: './basketball-form.css',
  templateUrl: './basketball-form.html',
})
export class BasketballForm {
  private fb = inject(FormBuilder);
  private service = inject(Basketball);
  private router = inject(Router)

  basketballId = input<string>();

  basketballForm: FormGroup = this.fb.group({
    teamName: ['', [Validators.required, Validators.minLength(2)]],
    city: ['', [Validators.required]],
    yearCreated: [2000, [notInFuture]],
    hasWonChampionship: [false],
    numOfPlayers: [15],
  },
    {validators: nameNotCity}
  );
  constructor() {
    effect(() => {
      const id = this.basketballId();
      if (id) {
        const team = this.service.basketballList().find(t => t.id ===Number(id));
        if (team) {
          this.basketballForm.patchValue(team);
        }
      }
    });
  }
  protected onSubmit() {

    if (this.basketballForm.invalid) {
      return;
    }

    const value = this.basketballForm.getRawValue();
    const id = this.basketballId();

    if (id) {
      this.service.updateTeam({id: Number(id), ...value})
      this.router.navigate(['/Basketball', id])
    }else {
      this.service.addTeam({id: Date.now(), ...value});
      this.basketballForm.reset({yearCreated: 2000, hasWonChampionship: false, numOfPlayers: 15});
    }
  }
}

