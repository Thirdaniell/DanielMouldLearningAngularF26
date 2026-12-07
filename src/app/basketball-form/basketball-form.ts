import { afterNextRender, Component, effect, ElementRef, inject, input, viewChild } from '@angular/core';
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
import {MatError, MatFormField, MatHint, MatInput, MatLabel} from "@angular/material/input";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatButton} from "@angular/material/button";
import {MatSnackBar} from "@angular/material/snack-bar";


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
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatInput,
    MatHint,
    MatError,
    MatCheckbox,
    MatButton,
  ],
  selector: 'app-basketball-form',
  styleUrl: './basketball-form.css',
  templateUrl: './basketball-form.html',
})
export class BasketballForm {
  private firstField = viewChild<ElementRef<HTMLInputElement>>('firstField');
  private fb = inject(FormBuilder);
  private service = inject(Basketball);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  basketballId = input<string>();

  basketballForm: FormGroup = this.fb.group(
    {
      teamName: ['', [Validators.required, Validators.minLength(2)]],
      city: ['', [Validators.required]],
      yearCreated: [2000, [notInFuture]],
      hasWonChampionship: [false],
      numOfPlayers: [15],
    },
    { validators: nameNotCity },
  );
  constructor() {
    effect(() => {
      const id = this.basketballId();
      if (id) {
        const team = this.service.basketballList().find((t) => t.id === id);
        if (team) {
          this.basketballForm.patchValue(team);
        }
      }
    });
    //Puts the cursor in the first field after the form is drawn; ngOnInit runs too early because the input isn't in the DOM yet.
    afterNextRender(() => {
      this.firstField()?.nativeElement.focus();
    });
  }
  protected onSubmit() {
    if (this.basketballForm.invalid) {
      return;
    }

    const value = this.basketballForm.getRawValue();
    const id = this.basketballId();

    if (id) {
      this.service.updateTeam({ id: id, ...value });
      this.router.navigate(['/Basketball', id]);
      this.snackBar.open('Team updated', 'OK', { duration: 3000 });
    } else {
      this.service.addTeam({ id: crypto.randomUUID(), ...value });
      this.snackBar.open('Team added', 'OK', { duration: 3000 });
      this.basketballForm.reset({ yearCreated: 2000, hasWonChampionship: false, numOfPlayers: 15 });
    }
  }
}

