declare module "uikit" {
  export interface UIkitDropdownInstance {
    show(): void;
    hide(delay?: number | boolean): void;
    isToggled(): boolean;
    $destroy(removeEl?: boolean): void;
  }

  export interface UIkitDropdownOptions {
    mode?: "click" | "hover" | "click, hover" | "none";
    pos?:
      | "bottom-left"
      | "bottom-center"
      | "bottom-right"
      | "bottom-justify"
      | "top-left"
      | "top-center"
      | "top-right"
      | "top-justify";
    offset?: number;
    flip?: boolean;
    animation?: string | false;
    duration?: number;
    container?: string | HTMLElement | false;
    boundary?: string | HTMLElement | false;
    toggle?: string | HTMLElement | false;
    autoUpdate?: boolean;
  }

  interface UIkitStatic {
    use(plugin: unknown): void;
    dropdown(el: HTMLElement, options?: UIkitDropdownOptions): UIkitDropdownInstance;
    util: {
      on(el: Element | Document | Window, type: string, handler: (e: Event) => void): () => void;
    };
  }

  const UIkit: UIkitStatic;
  export default UIkit;
}

declare module "uikit/dist/js/uikit-icons" {
  const Icons: unknown;
  export default Icons;
}
