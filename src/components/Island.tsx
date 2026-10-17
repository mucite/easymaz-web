import type { ComponentType } from 'react';

/**
 * A component that is interactive in the browser, rendered in full at build time.
 *
 * The prerender writes the component's markup inside a container that carries its name and its
 * props; src/main.tsx hydrates that container in place when it nears the viewport. Everything
 * outside an island is static HTML and never runs in the browser. Props must be plain JSON.
 */
export function Island<P extends object>({
  name,
  component: Component,
  props,
}: {
  name: 'calculator' | 'callback';
  component: ComponentType<P>;
  props: P;
}) {
  return (
    <div data-island={name} data-props={JSON.stringify(props)} className="island">
      <Component {...props} />
    </div>
  );
}
