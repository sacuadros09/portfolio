/** Three decorative slivers; place it with `className` inside a positioned parent. */
export function Shards({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`shards ${className}`}>
      <i />
      <i />
      <i />
    </span>
  );
}
