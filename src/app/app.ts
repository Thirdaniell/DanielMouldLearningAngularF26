import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {EditLock} from './services/edit-lock';
import {Loading} from './services/loading';
import {ErrorService} from './services/error';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import {toSignal} from "@angular/core/rxjs-interop";
import {map} from "rxjs";
import {MatToolbarModule} from "@angular/material/toolbar";
import {MatSidenavModule} from "@angular/material/sidenav";
import {MatListModule} from "@angular/material/list";
import {MatIconModule} from "@angular/material/icon";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [
    RouterOutlet,
    RouterLinkActive,
    RouterLink,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
  ],
})
export class App {
  protected errors = inject(ErrorService);
  protected loading = inject(Loading);
  protected lock = inject(EditLock);
  protected readonly title = signal('DanielMouldLearningAngularF26');
  private breakpoints = inject(BreakpointObserver);

  isHandset = toSignal(this.breakpoints.observe(Breakpoints.Handset).pipe(map((r) => r.matches)), {
    initialValue: false,
  });
}
