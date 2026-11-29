export function IntroCurtain({skip}: {skip: boolean}) {
  if (skip) {
    return null;
  }

  return (
    <div id="intro" aria-hidden="true">
      <b>
        Welcome<span>.</span>
      </b>
    </div>
  );
}
