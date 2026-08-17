import { BehaviorSubject } from 'rxjs';

/**
 * Ported from @stewie/framework 17.0.20 (removed in 22).
 * Property decorator: mirrors an @Input() property `foo` into an observable `foo$`.
 */
export function InputObservable() {
  return function (target: any, key: string) {
    const subjects = new WeakMap<any, BehaviorSubject<any>>();
    const backingFields = new WeakMap<any, any>();
    Object.defineProperty(target, key, {
      configurable: false,
      get() {
        return backingFields.get(this);
      },
      set(value: any) {
        backingFields.set(this, value);
        subjects.get(this)?.next(value);
      }
    });
    Object.defineProperty(target, key + '$', {
      configurable: false,
      get() {
        let subject = subjects.get(this);
        if (!subject) {
          subject = new BehaviorSubject(backingFields.get(this));
          subjects.set(this, subject);
        }
        return subject.asObservable();
      }
    });
  };
}
