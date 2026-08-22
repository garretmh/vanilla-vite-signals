import { effect } from "alien-signals/esm";
import { type MaybeReadonlySignal, toValue } from "./signals.ts";

type CreateElementListeners<El extends HTMLElement> = {
  [Ev in keyof HTMLElementEventMap as `on${Capitalize<Ev>}`]?: (
    this: El,
    event: HTMLElementEventMap[Ev],
  ) => void;
};
interface CreateElementAttributes {
  [attribute: string]: any;
}
type CreateElementProps<El extends HTMLElement> =
  & CreateElementListeners<El>
  & CreateElementAttributes;

export function createElement<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  attributes: CreateElementProps<HTMLElementTagNameMap[K]> = {},
  children: MaybeReadonlySignal<
    ReadonlyArray<MaybeReadonlySignal<Node | string>>
  > = [],
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tagName);
  // TODO: Make super reactive!
  for (const name of Object.keys(attributes)) {
    if (/^on[A-Z]/.test(name)) {
      const type = name[2].toLowerCase() + name.slice(3);
      const listener = attributes[name] as EventListener;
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
