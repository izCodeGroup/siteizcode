import { Component, ReactNode } from "react";

/** Engole erros de um trecho opcional (ex.: WebGL) para não derrubar a página inteira. */
export default class SilentBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("[izcode] efeito 3D desativado:", error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
