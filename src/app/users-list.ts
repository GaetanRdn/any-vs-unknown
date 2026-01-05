import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HttpUserAdapter } from './http-user-adapter';

@Component({
  selector: 'users-list',
  host: { class: 'text-default space-y-8 mx-auto block text-center' },
  template: `
    @for (user of users.value(); track user.id) {
      <h1 class="text-2xl">{{ user.name }}</h1>
      <p class="text-base">{{ user.email }}</p>  <!-- typo non détectée! -->
    }
  `,
})
export class UsersList {
  protected readonly users = inject(HttpUserAdapter).allUsers;
}
