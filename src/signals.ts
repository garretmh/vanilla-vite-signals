export type Signal<T> = { (): T; (value: T): void };
export type ReadonlySignal<T> = () => T;

export type MaybeSignal<T> = T | Signal<T>;
export type MaybeReadonlySignal<T> = T | ReadonlySignal<T>;

export function toValue<T>(maybeSignal: MaybeReadonlySignal<T>): T {
  return typeof maybeSignal === "function"
    ? (maybeSignal as () => T)()
    : maybeSignal;
}
