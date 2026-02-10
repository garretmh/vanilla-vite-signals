import { type MaybeReadonlySignal, toValue } from "./signals.ts";
import "./style.css";
import typescriptLogo from "./typescript.svg";
import viteLogo from "/vite.svg";
import alienSignalsLogo from "/alien-signals.png";
import { computed, effect, signal } from "alien-signals/esm";

function createElement<K extends keyof HTMLElementTagNameMap>(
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
const $ = createElement;

const $counter = signal(0);

const template = $("div", {}, [
  $("a", { href: "https://vite.dev", target: "_blank" }, [
    $("img", { src: viteLogo, class: "logo", alt: "Vite logo" }),
  ]),
  $("a", {
    href: "https://www.typescriptlang.org/",
    target: "_blank",
  }, [
    $("img", {
      src: typescriptLogo,
      class: "logo vanilla",
      alt: "TypeScript logo",
    }),
  ]),
  $("a", {
    href: "https://github.com/stackblitz/alien-signals/tree/master",
    target: "_blank",
  }, [
    $("img", {
      src: alienSignalsLogo,
      class: "logo",
      alt: "Alien Signals logo",
    }),
  ]),
  $("h1", {}, ["Vite + TypeScript + Alien Signals"]),
  $("div", { class: "card" }, [
    $("button", {
      onClick: () => $counter($counter() + 1),
    }, [
      computed(() => `count is ${$counter()}`),
    ]),
  ]),
  $("div", {}, [
    computed(() => `double count is ${$counter() * 2}!`),
  ]),
  $("p", { class: "read-the-docs" }, [
    "Click on the logos to learn more",
  ]),
]);

document.querySelector<HTMLDivElement>("#app")?.replaceChildren(template);
