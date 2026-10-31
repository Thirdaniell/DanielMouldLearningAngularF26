import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {Basketball} from '../services/basketball';


@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-basketball-form',
  styleUrl: './basketball-form.css',
  templateUrl: './basketball-form.html',
})
export class BasketballForm {
  private fb = inject(FormBuilder);
  private service = inject(Basketball);

  basketballForm: FormGroup = this.fb.group({
    teamName: ['', [Validators.required, Validators.minLength(2)]],
    city: ['', [Validators.required]],
    yearCreated: [2000],
    hasWonChampionship: [false],
    numOfPlayers: [15],
  });
  protected onSubmit() {

    if (this.basketballForm.invalid) {
      return;
    }

    const value = this.basketballForm.getRawValue();

    this.service.addTeam({id: Date.now(), ...value});

    this.basketballForm.reset({yearCreated: 2000, hasWonChampionship: false});
  }
}

