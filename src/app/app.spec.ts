import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { By } from '@angular/platform-browser';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { DebugElement } from '@angular/core';
import { FormGroup } from '@angular/forms';

describe(App, () => {
  it('should display title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const title = fixture.nativeElement.querySelector('h1');

    expect(title.textContent).toEqual('Hello from EasyAngularKit!');
  });
});
