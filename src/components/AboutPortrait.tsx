/** Recruiter-facing About uses the verified real portrait until the sculpt is approved. */
export function AboutPortrait() {
  return (
    <figure className="about-photo-card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/girendra-640.webp"
        srcSet="/images/girendra-320.webp 320w, /images/girendra-640.webp 640w"
        sizes="(max-width:760px) 220px, (max-width:1100px) 260px, 320px"
        width={640}
        height={640}
        loading="lazy"
        decoding="async"
        alt="Girendra Sinsinwar"
      />
      <figcaption>
        Girendra Sinsinwar<span>Go backend engineer</span>
      </figcaption>
    </figure>
  );
}
