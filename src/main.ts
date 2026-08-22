import "./style.css";
import typescriptLogo from "./typescript.svg";
import viteLogo from "/vite.svg";
import alienSignalsLogo from "/alien-signals.png";
import { computed, signal } from "alien-signals/esm";
import { $ } from "./createElement.ts";

const counter$ = signal(0);

const name$ = signal("you");

const dialog = $("dialog", { closedby: "any" }, [
  $("p", {}, ["Hey! Look at me! I'm a dialog!"]),
  $("form", {
    method: "dialog",
    onSubmit: (e) => {
      name$(new FormData(e.target as HTMLFormElement).get("name") as string);
    },
  }, [
    $("input", { name: "name" }),
    $("button", {}, ["Close"]),
  ]),
]);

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
    $("p", {}, ["Hello, ", name$, "!"]),
    $("button", { onClick: () => dialog.show() }, ["change name"]),
    dialog,
  ]),
  $("div", { class: "card" }, [
    $("button", {
      onClick: () => counter$(counter$() + 1),
    }, [
      computed(() => `count is ${counter$()}`),
    ]),
  ]),
  $("div", {}, [
    computed(() => `double count is ${counter$() * 2}!`),
  ]),
  $("p", { class: "read-the-docs" }, [
    "Click on the logos to learn more",
  ]),
]);

document.querySelector<HTMLDivElement>("#app")?.replaceChildren(template);
