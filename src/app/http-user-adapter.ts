import {HttpClient, httpResource} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import * as z from 'zod/mini';

const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
});

type User = z.infer<typeof UserSchema>;

@Injectable({ providedIn: 'root' })
export class HttpUserAdapter {
  private readonly _http = inject(HttpClient);

  readonly allUsers = httpResource(() => `http://localhost:3000/users`, {
      parse: z.array(UserSchema).parse
  })

  getAll(): Observable<User[]> {
    return this._http.get<unknown[]>(`http://localhost:3000/users`).pipe(
        map((results => z.array(UserSchema).parse(results))),
    );
  }

  getById(id: string): Observable<User | null> {
    return this._http.get<unknown>(`http://localhost:3000/users/${id}`).pipe(
        map((result) => {
            const parsed = UserSchema.safeParse(result);

            return parsed.success ? parsed.data : null;
        })
    );
  }
}
