/** Server-rendered splash so logo appears before React/hydration. */
export function BootSplash() {
  return (
    <div id="boot-splash" className="boot-splash" aria-hidden="true">
      <div className="boot-splash__inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="boot-splash__logo boot-splash__logo--light"
          src="/logo-transparent.png"
          alt=""
          width={144}
          height={116}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="boot-splash__logo boot-splash__logo--dark"
          src="/logo-white.png"
          alt=""
          width={144}
          height={116}
        />
        <p className="boot-splash__label">Interior design</p>
        <div className="boot-splash__line" />
      </div>
    </div>
  );
}
