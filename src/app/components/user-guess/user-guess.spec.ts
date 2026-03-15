import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserGuess } from './user-guess';

describe('UserGuess', () => {
  let component: UserGuess;
  let fixture: ComponentFixture<UserGuess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserGuess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserGuess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
