import { Component, signal } from '@angular/core';
import { UsersList } from './users-list';
import {NgOptimizedImage} from "@angular/common";

@Component({
  selector: 'app-root',
  imports: [UsersList, NgOptimizedImage],
  host: { class: 'block text-center p-50 h-dvh' },
  template: `
    <header class="absolute top-4 left-4">
      <img ngSrc="./header-logo.webp" alt="Logo" width="50" height="50"/>
    </header>

    <users-list/>
  `,
})
export class App {}
