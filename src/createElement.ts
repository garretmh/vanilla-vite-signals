import { effect } from "alien-signals/esm";
import { type MaybeReadonlySignal, toValue } from "./signals.ts";

export function createElement<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  attributes: Record<string, string | EventListenerOrEventListenerObject> = {},
  children: MaybeReadonlySignal<
    ReadonlyArray<MaybeReadonlySignal<Node | string>>
  > = [],
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tagName);
  // TODO: Make super reactive!
  for (const name of Object.keys(attributes)) {
    if (/^on[A-Z]/.test(name)) {
      const type = name[2].toLowerCase() + name.slice(3);
      const listener = attributes[name] as EventListenerOrEventListenerObject;
      element.addEventListener(type, listener);
    } else {
      const value = attributes[name] as string;
      element.setAttribute(name, value);
    }
  }
  effect(() => {
    element.replaceChildren(...toValue(children).map(toValue));
  });
  return element;
}
export const $ = createElement;
