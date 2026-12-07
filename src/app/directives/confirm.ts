import { Directive, inject, input, output } from '@angular/core';
import {MatDialog} from "@angular/material/dialog";
import {ConfirmDialog} from "../confirm-dialog/confirm-dialog";

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'ask()',
  },
})
export class Confirm {
  question = input('Are you Sure?', {alias: 'appConfirm'});
  confirmed = output<void>();
  private dialog = inject(MatDialog);

  ask(): void {
    this.dialog.open(ConfirmDialog, { data: { message : this.question() } })
        .afterClosed().subscribe((ok) => {if (ok) this.confirmed.emit(); });
  }
}
